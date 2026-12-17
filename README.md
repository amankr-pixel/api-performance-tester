\# API Performance Tester



A full-stack API performance testing application built using Java, Spring Boot and React.js to analyze API response times under concurrent requests.



\## Features



\- Configurable API URL, request count and concurrency

\- Concurrent API request execution

\- Average, minimum and maximum response time

\- Successful request count

\- Interactive performance charts

\- Test history using localStorage

\- Loading indicators and error handling



\## Technology Stack



| Layer | Technology |

|-------|------------|

| Frontend | React.js, Recharts, CSS |

| Backend | Java, Spring Boot |

| API | REST APIs |

| Performance | Multithreading, Concurrency |

| Build Tool | Maven |

| Version Control | Git, GitHub |



\## Architecture



```mermaid

flowchart TD

&#x20;   A\[React Frontend] --> B\[Spring Boot REST API]

&#x20;   B --> C\[Concurrent Request Execution]

&#x20;   C --> D\[Target API]

&#x20;   D --> E\[Performance Metrics]

&#x20;   E --> A

```



\## Installation



Clone the repository:



```bash

git clone https://github.com/amankr-pixel/api-performance-tester.git

```



\### Backend



```bash

cd Backend/APITester

mvn spring-boot:run

```



\### Frontend



Navigate to the React project directory.



```bash

npm install

npm run dev

```



\## Sample API Test



\- API URL: https://jsonplaceholder.typicode.com/posts

\- Number of requests: 10

\- Concurrency: 2



\## Future Enhancements



\- P95 and P99 latency metrics

\- Throughput measurement

\- Custom HTTP headers

\- Additional HTTP methods

\- Docker containerization

\- Export performance reports



\## Author



\*\*Aman Kumar\*\*



\- GitHub: https://github.com/amankr-pixel

\- LinkedIn: https://www.linkedin.com/in/amankumar5606/


## Application Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Performance Results
![Performance Results](screenshots/results.png)

### Test History
![Test History](screenshots/history.png)


