## Kubernetes Installation on Local

### Options
- minikube
- kind

**In our local we are using kind**

### Prerequisites
- Docker Desktop installed on local
- Had an administrator access of the machine

### Step 1: Install kubectl

kubectl is the Kubernetes command line tool that lets you interact with Kubernetes cluster
1. Download the latest release from [kubectl](https://kubernetes.io/docs/tasks/tools/) 
2. Add the binary in to your PATH
3. Check the installation 
``kubectl version``

### Step 2: Install KinD
To install kind follow the kind [doc](https://kind.sigs.k8s.io/docs/user/quick-start/)

``kind --version``

### Step 3: Create a cluster
1. Create a config yaml file

```bash
# cluster-config.yml
kind: Cluster
apiVersion: kind.x-k8s.io/v1alpha4
nodes:
- role: control-plane # The Master Node
- role: worker # Worker Node 1
- role: worker # Worker Node 2
```

2. Run the command ``kubectl create cluster --name <cluster_name> --config cluster-config.yml``

The above will create a cluster with one master node and two worker nodes
- NOTE: To start and stop there is no specific command so use docker desktop for this activity.

## Few Debug Commands
```bash
# Kubernetes Cluster Context
kubectl config view
kubectl config get-contexts
kubectl config current-context
kubectl config current-context --current --namespace=<namespace>

kubectl config use-context <context_name>
docker inspect devops-analysis-control-plane --format '{{json .NetworkSettings.Ports}}'
docker inspect kind-control-plane | grep IPAddress
docker network inspect kind




# CRUD Operations on Cluster
kind create cluster --name <cluster name> --config <config.yaml>
kind get clusters
kind delete cluster --name <cluster name>

kubectl get nodes
kubectl get storageclass
kubectl describe storageclass <storage_name >
kubectl get pods -A
kubectl get pods -o wide
kubectl get pvc
kubectl get pv
kubectl exec -it pod_name -- sh

kubectl apply -f <file_name.yml >
kubectl delete <resource > <resource_name >


kubectl run test --rm -it --image=busybox -- sh


# Inside Pod Run
wget -qO- service_name

```

## Ingress Controller Installation

```bash
kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/main/deploy/static/provider/kind/deploy.yaml

kubectl logs -n ingress-nginx deploy/ingress-nginx-controller
kubectl get endpoints web


```

## Metallb Installation

``
kubectl apply -f https://raw.githubusercontent.com/metallb/metallb/v0.13.12/config/manifests/metallb-native.yaml

kubectl get pods -n metallb-system

``



