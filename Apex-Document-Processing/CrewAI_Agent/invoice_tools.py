import json
from datetime import datetime
from typing import List, Dict, Optional
from crewai.tools import tool

INVOICE_DATABASE = []

@tool("Invoice Query Tool")
def query_invoices(query: str) -> str:
    """
    Search our records for anything matching the vendor, invoice ID, or date.
    
    Args:
        query: The string you're looking for (like 'TechSupplies' or '2026-03').
    """
    query = query.lower()
    matches = [
        inv for inv in INVOICE_DATABASE 
        if query in inv.get("vendor_name", "").lower() or 
           query in inv.get("invoice_number", "").lower() or 
           query in inv.get("date", "").lower()
    ]
    
    if not matches:
        return f"Sorry, couldn't find any invoices matching '{query}'."
    
    return json.dumps(matches, indent=2)

@tool("Amount Outlier Detector")
def amount_outlier_detector(vendor_name: str, current_amount: float) -> str:
    """
    Checks if an invoice amount is way off based on what we usually see from this vendor.
    """
    if not INVOICE_DATABASE:
        return "Database is empty, so I can't really compare this amount to anything."

    history = []
    for inv in INVOICE_DATABASE:
        if inv.get('vendor_name') == vendor_name:
            val = inv.get('total_amount') or inv.get('amount')
            if val is not None:
                history.append(val)
    
    if not history:
        return f"First time seeing '{vendor_name}', so this amount looks fine for now."

    avg = sum(history) / len(history)
    
    if current_amount > avg * 2.5:
        return f"Flagged: This looks high! Customary average for {vendor_name} is ${avg:.2f}, but this one is ${current_amount}."
    elif current_amount < avg * 0.2:
        return f"Flagged: This looks unusually low. Average is ${avg:.2f}, but this is only ${current_amount}."

    return f"Looks good. The amount ${current_amount} is right in the ballpark of the ${avg:.2f} average."

@tool("Duplicate Invoice Checker")
def duplicate_invoice_checker(invoice_number: Optional[str] = None, vendor_name: Optional[str] = None, date: Optional[str] = None, amount: Optional[float] = None) -> str:
    """
    Scans the database to see if we've already logged this exact invoice.
    """
    for record in INVOICE_DATABASE:
        if invoice_number and record.get("invoice_number") == invoice_number:
            return f"Heads up! Invoice #{invoice_number} is already in the system."
        
        if vendor_name and date and amount:
            rec_val = record.get("total_amount") or record.get("amount")
            if (record.get("vendor_name") == vendor_name and 
                record.get("date") == date and 
                rec_val == amount):
                return f"Duplicate alert: We already have an invoice from '{vendor_name}' for ${amount} on {date}."

    return "No duplicates found. All clear!"

@tool("Vendor Behavior Analyzer")
def vendor_behavior_analyzer(vendor_name: str, new_invoice_date: str) -> str:
    """
    Checks if a vendor is suddenly spamming us with invoices in a single week.
    """
    past_dates = [inv['date'] for inv in INVOICE_DATABASE if inv.get('vendor_name') == vendor_name]
    
    try:
        current_dt = datetime.strptime(new_invoice_date, "%Y-%m-%d")
        history_dts = [datetime.strptime(d, "%Y-%m-%d") for d in past_dates]
    except ValueError:
        return "The sequence of dates is a bit wonky. Make sure they're YYYY-MM-DD."

    burst_count = sum(1 for d in history_dts if 0 <= (current_dt - d).days <= 7)

    if burst_count > 5:
         return f"Flagged: '{vendor_name}' has sent {burst_count} invoices this week. That's a bit much!"

    return f"Vendor activity for {vendor_name} seems normal."

@tool("Date Irregularity Checker")
def date_irregularity_checker(invoice_date: str, upload_date: str) -> str:
    """
    Catch invoices with dates in the future or ones that are super old.
    """
    try:
        inv_dt = datetime.strptime(invoice_date, "%Y-%m-%d")
        up_dt = datetime.strptime(upload_date, "%Y-%m-%d")
    except ValueError:
        return "Dates need to be in YYYY-MM-DD format."

    if inv_dt > up_dt:
        return f"Flagged: The invoice date ({invoice_date}) is in the future? Today is {upload_date}."
    
    if (up_dt - inv_dt).days > 365:
        return f"Flagged: This invoice is over a year old ({invoice_date})."

    return "Date looks perfectly fine."

@tool("Tax and Total Consistency Checker")
def tax_total_consistency_checker(subtotal: float, tax_amount: float, total: float) -> str:
    """
    Quickly verifies the math: subtotal + tax = total.
    """
    expected = subtotal + tax_amount
    gap = abs(expected - total)

    if gap == 0:
        return "The math checks out perfectly."
    elif gap <= 0.05: 
        return f"Slight rounding difference (${gap:.2f}), but probably nothing to worry about."
    else:
        return f"Math error: {subtotal} + {tax_amount} should be {expected}, but the invoice says {total}."

