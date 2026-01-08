# Kubernetes 101: Node.js Example with Pods, Services, and Ingress

A hands-on example demonstrating Kubernetes fundamentals using a simple Node.js application on Docker Desktop.

## Prerequisites

- **Docker Desktop** with Kubernetes enabled
- **kubectl** CLI configured for Docker Desktop cluster
- **Node.js** (optional, for local testing)

### Verify Setup

```bash
# Check kubectl is configured for Docker Desktop
kubectl config get-contexts

# Ensure docker-desktop context is current
kubectl config use-context docker-desktop
```

## Project Structure

```
kubernetes101/
├── app/
│   ├── index.js        # Node.js Express application
│   ├── package.json    # Node.js dependencies
│   └── Dockerfile      # Container image definition
├── k8s/
│   ├── deployment.yaml # Kubernetes Deployment (2 replicas)
│   ├── service.yaml    # LoadBalancer Service
│   └── ingress.yaml    # Ingress for hostname routing
└── README.md
```

## Quick Start

### Step 1: Build the Docker Image

```bash
cd app
docker build -t k8s-node-app:1.0 .
```

### Step 2: Deploy to Kubernetes

```bash
# Apply all Kubernetes manifests
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml

# Verify pods are running
kubectl get pods

# Verify service is created
kubectl get services
```

### Step 3: Access the Application

With Docker Desktop, the LoadBalancer service maps to localhost:

```bash
# Test the application
curl http://localhost:3000

# Or open in browser
open http://localhost:3000
```

You should see: **"Hello from Kubernetes Node.js app!"**

## Optional: Setup Ingress for Hostname Routing

### Install NGINX Ingress Controller

```bash
kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v1.8.2/deploy/static/provider/cloud/deploy.yaml

# Wait for the controller to be ready
kubectl wait --namespace ingress-nginx \
  --for=condition=ready pod \
  --selector=app.kubernetes.io/component=controller \
  --timeout=120s
```

### Apply Ingress Resource

```bash
kubectl apply -f k8s/ingress.yaml
```

### Configure Local DNS

Add to your hosts file (`/etc/hosts` on Mac/Linux, `C:\Windows\System32\drivers\etc\hosts` on Windows):

```
127.0.0.1   nodeapp.local
```

### Test Ingress

```bash
curl http://nodeapp.local

# Or open in browser
open http://nodeapp.local
```

## Useful Commands

```bash
# View pod logs
kubectl logs -l app=nodejs-app

# Scale deployment
kubectl scale deployment nodejs-app --replicas=5

# Get deployment details
kubectl describe deployment nodejs-app

# Get service details
kubectl describe service nodejs-service

# Watch pods in real-time
kubectl get pods -w

# Port forward to a specific pod (for debugging)
kubectl port-forward deployment/nodejs-app 8080:3000
```

## Cleanup

```bash
# Remove all resources
kubectl delete -f k8s/ingress.yaml
kubectl delete -f k8s/service.yaml
kubectl delete -f k8s/deployment.yaml

# Remove ingress controller (optional)
kubectl delete -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v1.8.2/deploy/static/provider/cloud/deploy.yaml

# Remove Docker image
docker image rm k8s-node-app:1.0
```

## Key Concepts

### Pods
The smallest deployable unit in Kubernetes. Each pod contains one or more containers that share networking and storage.

### Deployments
Manage pod replicas and handle rolling updates. Our deployment maintains 2 replicas of the Node.js app.

### Services
Provide stable networking endpoints for pods. Our LoadBalancer service exposes the app at `localhost:3000`.

### Ingress
Routes external HTTP/HTTPS traffic to services based on hostnames and paths. Requires an Ingress Controller (NGINX).

## Troubleshooting

**Pods not starting?**
```bash
kubectl describe pod <pod-name>
kubectl logs <pod-name>
```

**Image not found?**
Ensure `imagePullPolicy: Never` is set in deployment.yaml when using local images.

**Ingress not working?**
- Check ingress controller is running: `kubectl get pods -n ingress-nginx`
- Verify hosts file entry is correct
- Ensure no other service is using port 80

## License

MIT
