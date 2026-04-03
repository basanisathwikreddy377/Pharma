import os
import json
from dotenv import load_dotenv
from crewai import Agent, Task, Crew, Process

# Supporting tools we built for invoice analysis
from invoice_tools import (
    amount_outlier_detector,
    duplicate_invoice_checker,
    vendor_behavior_analyzer,
    date_irregularity_checker,
    tax_total_consistency_checker,
    query_invoices,
    INVOICE_DATABASE
)

load_dotenv()

def load_all_invoices():
    """Reads test_data.json and extracts every unique invoice we have."""
    data_path = os.path.join(os.path.dirname(__file__), 'test_data.json')
    
    if not os.path.exists(data_path):
        print(f"Bummer, couldn't find {data_path}!")
        return

    with open(data_path, 'r') as f:
        raw_data = json.load(f)

    seen = set()
    for scenario in raw_data.get('scenarios', []):
        new_inv = scenario.get('new_invoice', {})
        if new_inv:
            key = (new_inv.get('vendor_name'), new_inv.get('invoice_number'))
            if key not in seen:
                INVOICE_DATABASE.append(new_inv)
                seen.add(key)
        
        for record in scenario.get('database_records', []):
            rec_key = (record.get('vendor_name'), record.get('invoice_number', 'N/A'))
            if rec_key not in seen:
                if 'amount' in record and 'total_amount' not in record:
                    record['total_amount'] = record['amount']
                
                INVOICE_DATABASE.append(record)
                seen.add(rec_key)

analyst_agent = Agent(
    role="Invoice Data Expert",
    goal="Help users understand and audit their invoice data by searching and analyzing records.",
    backstory="You're a friendly but sharp financial analyst who knows these invoices inside out. You're quick to spot errors and always ready to help.",
    verbose=False,
    allow_delegation=False,
    tools=[
        query_invoices,
        amount_outlier_detector,
        duplicate_invoice_checker,
        vendor_behavior_analyzer,
        date_irregularity_checker,
        tax_total_consistency_checker
    ]
)

def run_chat():
    load_all_invoices()
    
    while True:
        try:
            query = input("\nWhat would you like to know about the invoices? (Type 'exit' to quit): ").strip()
            if query.lower() in ['exit', 'quit', 'q']:
                print("Catch ya later!")
                break
            
            if not query:
                continue

            analyze_task = Task(
                description=f"User query: '{query}'. Search the database and give a clear, helpful answer.",
                expected_output="A natural and accurate response based on the invoice data found.",
                agent=analyst_agent
            )

            worker_crew = Crew(
                agents=[analyst_agent],
                tasks=[analyze_task],
                process=Process.sequential,
                verbose=False
            )

            print("Thinking...")
            result = worker_crew.kickoff()
            print(f"\nResult: {result}")

        except EOFError:
            break
        except Exception as err:
            print(f"Oops, something went wrong: {err}")

if __name__ == "__main__":
    run_chat()
