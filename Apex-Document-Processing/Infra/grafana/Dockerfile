FROM grafana/grafana:10.2.2

# Copy provisioning configurations
COPY provisioning /etc/grafana/provisioning

# Copy dashboards
COPY dashboards /var/lib/grafana/dashboards

# Set environment variables
ENV GF_SECURITY_ADMIN_USER=admin
ENV GF_SECURITY_ADMIN_PASSWORD=admin
ENV GF_USERS_ALLOW_SIGN_UP=false
ENV GF_SERVER_ROOT_URL=http://localhost:3001
ENV GF_INSTALL_PLUGINS=grafana-clock-panel,grafana-piechart-panel

# Expose Grafana port
EXPOSE 3000

# Run as root to set permissions, then switch to grafana user
USER root
RUN chown -R grafana:grafana /var/lib/grafana/dashboards
USER grafana
