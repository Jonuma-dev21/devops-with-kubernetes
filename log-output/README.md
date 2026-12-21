# Exercise 1.1 — Getting started

A minimal Node.js application that generates one UUID at startup, keeps it in memory, and writes it to standard output every five seconds with an ISO 8601 timestamp.

## Run locally

Requires Node.js 18 or later.

```bash
npm start
```

## Build the Docker image

From this directory:

```bash
docker build -t log-output:1.0 .
```

## Deploy to Kubernetes

The Deployment uses the local image `log-output:1.0`. With Minikube, build the image into Minikube's image cache:

```bash
minikube image build -t log-output:1.0 .
kubectl apply -f kubernetes/deployment.yaml
kubectl get pods -l app=log-output
kubectl logs -f deployment/log-output
```

For another local cluster, ensure the image is available to its container runtime before applying the Deployment.

## Expected output

The UUID remains the same for the lifetime of the process; the timestamp changes every five seconds.

```text
2026-12-21T18:00:00.000Z: 8523ecb1-c716-4cb6-a044-b9e83bb98e43
2026-12-21T18:00:05.000Z: 8523ecb1-c716-4cb6-a044-b9e83bb98e43
```
