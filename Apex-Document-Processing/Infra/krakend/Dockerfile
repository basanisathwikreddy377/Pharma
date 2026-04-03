FROM devopsfaith/krakend:2.5

# Copy configuration
COPY krakend.json /etc/krakend/krakend.json

# Expose ports
# 8080 - API Gateway
# 8090 - Metrics
EXPOSE 8080 8090

# Health check
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost:8080/__health || exit 1

# Run KrakenD
CMD ["run", "-c", "/etc/krakend/krakend.json"]
