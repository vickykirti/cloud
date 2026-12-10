# Docker Built and Pushed on Docker Hub

# 0. Free up port 3000 and confirm the cluster and kubectl context and set it to tools/desired local cluster provisioners:
docker compose down
kubectl config use-context <whatevername> in this case use "kubectl config use-context kind-k8s-demo"
kubectl config current-context
kubectl get nodes

# Step 1: Namespace
kubectl apply -f kubernetes/namespace.yaml
kubectl get namespace k8s-demo

# Step 2: ConfigMap and Mongo
kubectl apply -f kubernetes/configmap.yaml
kubectl apply -f kubernetes/mongo/service.yaml
kubectl apply -f kubernetes/mongo/statefulset.yaml

# Verify:
kubectl rollout status statefulset/mongo -n k8s-demo
kubectl get pods -n k8s-demo

# Step 3: Node
kubectl apply -f kubernetes/node/deployment.yaml
kubectl apply -f kubernetes/node/service.yaml
kubectl rollout status deployment/node-demo -n k8s-demo

# Verify:
kubectl get pods -n k8s-demo
kubectl logs deployment/node-demo -n k8s-demo

# Step 4: Open the app from your machine
kubectl port-forward -n k8s-demo svc/node-service 3000:3000

# True joy to see them scale:
kubectl scale deployment/node-demo -n k8s-demo --replicas=3
kubectl get pods -n k8s-demo

kubectl get all -n k8s-demo (or see all the nodes across the namespace)