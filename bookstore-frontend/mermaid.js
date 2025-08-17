graph TD
    subgraph "User's Browser"
        U[User]
    end

    subgraph "Kubernetes Cluster"
        direction LR
        I[Ingress Controller<br>e.g. NGINX]

        subgraph "Namespace: bookstore-app"
            direction TB
            subgraph "Frontend Tier"
                F_SVC[Service<br>frontend-svc<br>ClusterIP]
                F_DEP[Deployment<br>frontend-app]
                F_POD1[Pod: Frontend-Container]
                F_POD2[Pod: Frontend-Container]
            end

            subgraph "Backend Tier"
                B_SVC[Service<br>bookstore-svc<br>ClusterIP]
                B_DEP[Deployment<br>bookstore-microservice]
                B_POD1[Pod: Microservice-Container]
                B_POD2[Pod: Microservice-Container]
            end

            subgraph "Data Tier"
                DB_SVC[Service<br>db-svc<br>Headless]
                DB_STS[StatefulSet<br>database]
                DB_POD[Pod: DB-Container]
                PVC[PersistentVolumeClaim]
                PV[PersistentVolume<br>Physical Storage]
            end

            subgraph "Configuration"
                CM[ConfigMap<br>db-config]
                SEC[Secret<br>db-credentials]
            end
        end
    end

    %% Connections
    U -- HTTPS --> I
    I -- HTTP Routing --> F_SVC
    F_SVC --> F_DEP
    F_DEP -- Manages --> F_POD1
    F_DEP -- Manages --> F_POD2

    F_POD1 -- API Calls --> B_SVC
    F_POD2 -- API Calls --> B_SVC
    B_SVC --> B_DEP
    B_DEP -- Manages --> B_POD1
    B_DEP -- Manages --> B_POD2

    B_POD1 -- SQL Connection --> DB_SVC
    B_POD2 -- SQL Connection --> DB_SVC
    DB_SVC --> DB_POD
    DB_STS -- Manages --> DB_POD

    DB_POD -- Mounts & Uses --> SEC
    DB_POD -- Mounts & Uses --> CM
    B_POD1 -- Mounts & Uses --> SEC
    B_POD1 -- Mounts & Uses --> CM
    B_POD2 -- Mounts & Uses --> SEC
    B_POD2 -- Mounts & Uses --> CM

    DB_POD -- Claims Storage --> PVC
    PVC -- Binds to --> PV

    %% Styling
    classDef default fill:#2d3436,stroke:#dfe6e9,stroke-width:2px,color:#fff;
    classDef k8s fill:#3498db,stroke:#2980b9,stroke-width:2px,color:#fff;
    classDef user fill:#2ecc71,stroke:#27ae60,stroke-width:2px,color:#fff;
    classDef storage fill:#f1c40f,stroke:#f39c12,stroke-width:2px,color:#333;
    classDef config fill:#9b59b6,stroke:#8e44ad,stroke-width:2px,color:#fff;

    class U user;
    class I,F_SVC,B_SVC,DB_SVC,F_DEP,B_DEP,DB_STS,F_POD1,F_POD2,B_POD1,B_POD2,DB_POD k8s;
    class PVC,PV storage;
    class CM,SEC config;
