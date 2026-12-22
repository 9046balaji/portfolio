# Project claim verification — 22 December 2026

The checks below compare selected portfolio statements with repository source. File presence or a declared workflow is evidence of implementation, not proof of execution, model accuracy, a secure deployment, or production acceptance. GitHub destinations are public source links except Smart Timetable, whose origin returned 404 without authentication.

| Portfolio project | Source inspected | Result and limits |
| --- | --- | --- |
| Smart Timetable | Local `Time_Table` at `ff38884f` | FastAPI, Next.js and OR-Tools scheduling are present; institutional acceptance remains open. The working tree contains many existing changes, so this is not a claim that every local feature is published. |
| HeartGuard AI | `Heart` at `0600022`, `chatbot_service/agents/langgraph_orchestrator.py` | The graph registers 10 specialist nodes plus routing/supervision. Removed an unsupported 75/25 retrieval split and unsubstantiated clinical and compliance guarantees. No model evaluation was run. The source checkout contains unrelated missing model artifacts. |
| Aura Bank | `bank-management-system` at `8b5dfa8`, Jenkinsfile, VPC module, backend middleware and routes | Seven top-level stages are declared; some checks are non-blocking. Source includes bcrypt cost 12, a ledger and transfer idempotency handling. Corrected claims about universal validation and Helmet; this does not prove security or deployed infrastructure. |
| Docker | `Docker` at `ece82b0` | Documentation and Go, Node and Spring examples are present. Removed unsupported image-size and production-operation claims. |
| PDF Tools | `Pdf-Tools` at `8b0d9ad`, `api.py` and `Feature/api_features.py` | Flask/FastAPI files, Celery/Redis tasks and PDF security code are present; the Flask 1 GB limit is configuration, not a measured capacity. Corrected the documented routes, FastAPI port and response examples; checked all 17 listed endpoint paths against source; removed unsubstantiated throughput and exact operation/format counts. Endpoints were not executed. |
| Jenkins Remoting | `CodeAlpha_JenkinsRemoting` at `a68f8ea` | Compose config contains controller and SSH agent, and a Jenkinsfile defines Gradle test and build stages. No live cluster was tested. |
| Bash Scripting | `Bash-Scripting` at `9d2c8a5` | Utility and learning scripts exist for deployment, locking, log compression, backup and health checks. No claim of production deployment is implied. |
| Hospital Management | `Hospital-Management-System` at `cca3221`, `routes/index.js`, `models/User.js`, SQL schema | Corrected sample request field names, schema columns, bcrypt cost and unsupported claims about complete access control, cookies, rotation and concurrent scheduling. No database or service tests were run. |
| Dockerized Nginx | `CodeAlpha_DockerWebServer` at `9286de4` | Dockerfile, Compose, Nginx configuration and build/health-check workflow are present. No deployed server was tested. |
| Student Grade API | `CodeAlpha_StudentGradeAPI` at `c1a7cea` | Gradle declares Spring Boot 3.2 and Java 17; workflow declares test and build steps. No workflow execution was verified. |
| ML & DL Showcase | `collage-projects` at `2fb0bef` | Local checkout contains 34 notebooks; all 28 notebook paths used by the showcase resolve locally. Checked code cells for representative TensorFlow, PyTorch, transfer learning, XGBoost and LightGBM references. No notebooks or benchmarks were executed. |
| Git guide | Public `Git-GitHub` repository tree | Git command guides include submodules, subtrees and hooks. Content was not exhaustively audited. |
| Linux Notes | `Linux` at `3b1a815` and public tree | Only a minimal README was found; removed the unsupported toolkit and guide descriptions. |
| CI/CD examples | `CI-CD` at `7325e84` | Workflow files include build/test examples; the deployment step prints a message and the workflow needs correction before use. No deployment was performed. |

The HeartGuard and banking source checkouts had unrelated local changes; the code files used for these specific checks were not among the changed paths. GitHub was queried read-only for public repository contents. No model endpoint, production database, or recipient was contacted during code review.

## Local mobile performance experiments

The existing static-export preview was measured with Lighthouse 12, Chrome, simulated mobile throttling and Brotli. Earlier runs on the same workflow measured 90–92 performance and approximately 3.3–3.4 s LCP. In an isolated checkout, experiments included reducing hero blur, using a system monospace heading, optional font display, deferring the optional deployment simulation and certificate modal, delaying the particle animation, ordinary heading wrapping, and changing portrait preload to eager loading. Individual scores ranged from 87 to 91 and LCP from 3.4 to 3.6 s. Three runs of the certificate-modal split scored 90, 89 and 88 with 3.5 s LCP; the simulation split scored 90, 91 and 90 with 3.4–3.5 s LCP. These experiments did not meet the 95+ / under-2.5-second targets and were not retained.

The measured LCP element was the hero heading; Lighthouse attributed most simulated LCP to render delay. These synthetic results vary with machine contention and are not field data. Meeting the target may require a deeper restructuring of initial client-side rendering and validation on the actual host, rather than changing scoring settings or hiding content. No claim of achieving the performance target is made.
