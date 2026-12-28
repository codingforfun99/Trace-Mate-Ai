<div align="center">

# TraceMate AI

**Intelligent lost-and-found reporting, AI-assisted matching and real-time communication**

![Expo](https://img.shields.io/badge/Expo-SDK%2052-000020?logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React%20Native-0.76-61DAFB?logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)
![Python](https://img.shields.io/badge/Python-NLP%20%26%20Vision-3776AB?logo=python&logoColor=white)
![Socket.io](https://img.shields.io/badge/Socket.io-Real%20Time-010101?logo=socketdotio&logoColor=white)

</div>

**Project maintainer:** Fatima Ali  
**University:** Middlesex University Dubai  
**Degree:** BSc Artificial Intelligence and Data Science

## Overview

TraceMate AI is a mobile lost-and-found platform prototype designed to help people record missing possessions, report recovered items and connect through potential matches. The system brings together a React Native mobile interface, an Express backend, MongoDB data storage, natural language processing and computer vision integrations.

Instead of requiring every user to know an item's exact name or have a photograph, the application supports descriptive reports, uploaded imagery, location details and a matching workflow. A notification and messaging system supports follow-up between users so they can assess a possible match and coordinate a return.

The repository retains the existing application implementation, including its internal package and application identifiers.

## Features

| Feature | Description |
| --- | --- |
| Lost-item reports | Submit item descriptions, photographs, categories and location details. |
| Found-item reports | Record recovered belongings and use uploaded images to support descriptive information. |
| NLP-assisted matching | Compare lost and found descriptions using text preprocessing and multiple similarity measures. |
| Image captioning | Connect to BLIP-2 captioning functionality to produce text from supplied item imagery. |
| Text-to-image | Includes a Stability AI SDXL request integration for generating an illustrative image when an original photo is unavailable. |
| Location tagging | Expo Location and React Native Maps support locations associated with reports. |
| Account management | Registration, login and profile functionality using Express, MongoDB, bcrypt and JWT. |
| Notifications | View potential matches and manage notification states, including unread counts. |
| Real-time messaging | Socket.io provides live communication alongside REST-based message retrieval. |
| Dashboard and activity | Review reports, match activity and returned-item records. |

The source also contains a separate person-reporting and face-comparison prototype. It is not a validated identification system and is outside the recommended public demonstration scope.

## Application preview

<p align="center">
  <img src="screenshots/locatemate-app.png" alt="Original mobile application dashboard showing report actions and recent activity" width="390" />
</p>

The supplied screenshot is preserved without alteration. It shows the original application interface, including its existing sample display name and location entries. Review those details and obtain appropriate permission or anonymize them before publishing the screenshot publicly.

## System architecture

```mermaid
flowchart LR
    U["Mobile user"] --> M["Expo / React Native client"]
    M -->|HTTP requests| E["Node.js / Express API"]
    M <-->|Socket.io| E
    E <-->|Mongoose| D[("MongoDB")]
    E -->|Description comparison| P["Python NLP service"]
    P --> E
    E -->|Image caption request| B["BLIP-2 helper"]
    M -. "Configured image services" .-> V["External vision / SDXL APIs"]
    E --> N["Reports, matches and notifications"]
    N --> M
```

### Workflow

1. A registered user creates a lost-item or found-item report with the available details.
2. The mobile application submits the report to the backend.
3. The server records the report in MongoDB and can request a textual similarity comparison against candidate reports.
4. A configured matching workflow records possible matches and generates notifications.
5. Users review the matched reports and communicate using the in-app message interface.
6. The return workflow records a completed handover.

A suggested match is a candidate for human review, not proof that an item belongs to a particular user. Generated images are illustrations, not photographs of the actual missing item.

## Technology stack

| Layer | Technology |
| --- | --- |
| Mobile application | Expo SDK 52, React Native 0.76.9, React 18.3.1 |
| Navigation and local storage | React Navigation, AsyncStorage |
| Device capabilities | Expo Image Picker, Image Manipulator, File System and Location |
| Maps | React Native Maps |
| Backend | Node.js, Express 4.21, Axios, Multer |
| Database | MongoDB and Mongoose 8 |
| Account security | bcrypt, JSON Web Tokens |
| Real-time messaging | Socket.io and react-native-gifted-chat |
| NLP | NLTK, scikit-learn, NumPy, natural, compromise |
| Computer vision | Hugging Face Transformers, PyTorch, Pillow, BLIP-2; configured Stability AI integration |
| Optional prototype | Separate DeepFace service files |
| Native Android build | Gradle wrapper and Android project files |

## Natural language matching

The Python matching service in `findit/backend_findit/matching.py` implements text processing and description similarity. Its workflow includes:

- Normalization, tokenization, stop-word filtering and lemmatization.
- Synonym expansion and item-related feature processing.
- TF-IDF vectors with cosine similarity.
- Count-vector similarity.
- Jaccard similarity.
- A matching-words similarity method.

The service selects the highest score among the calculated methods and adds a small agreement boost when multiple methods exceed the configured comparison value, capped at 1.0. It returns the score and method metadata. The existing backend uses different test thresholds in different matching flows; these are prototype parameters rather than measured confidence or established accuracy.

The JavaScript matching helper communicates with the Python endpoint through the configured `PYTHON_API_URL`.

## Image description and generation

The supplied app contains integration points for both image captioning and text-to-image generation.

- `blip2_service.js` invokes the local Python captioning helper.
- `blip2_service.py` loads the existing `Salesforce/blip2-opt-2.7b` model through Transformers and uses PyTorch for inference.
- The mobile reporting screens also call a configurable caption service URL.
- The client configuration references the Stability AI SDXL text-to-image endpoint.

These integrations depend on model downloads, computing resources and working third-party endpoints. The model weights, hosted services and API credentials are not included.

## Repository structure

```text
TraceMate-AI/
├── README.md
├── NOTICE.md                     # Original source attribution
├── .gitignore
├── package.json
├── package-lock.json
├── screenshots/
│   └── locatemate-app.png
└── findit/
    ├── App.js                   # Main application and navigation
    ├── app.json                 # Expo configuration
    ├── config.js                # Service addresses and integration settings
    ├── package.json
    ├── package-lock.json
    ├── assets/                  # Application graphics and branding
    ├── android/                 # Native Android build project
    ├── screens/                 # Login, reports, activity, chat and matching UI
    ├── utils/
    └── backend_findit/
        ├── app.js               # Express API and Socket.io server
        ├── matching.js          # JavaScript matching helper
        ├── matching.py          # Python NLP comparison service
        ├── blip2_service.js     # Node-to-Python captioning helper
        ├── blip2_service.py     # BLIP-2 image captioning
        ├── deepface_server.py   # Separate prototype service
        ├── *schema.js           # MongoDB model definitions
        ├── userdetail.js        # User data model
        ├── src/                 # Additional prototype route/controller files
        ├── requirements.txt
        ├── package.json
        └── package-lock.json
```

The root layout is preserved after removing the outer download folder. The `findit/` directory remains intentionally nested because it is the mobile application root.

## Getting started

### Prerequisites

- A Node.js version compatible with the supplied Expo SDK 52 project.
- A local MongoDB installation or a separately configured MongoDB instance.
- Python and a compatible virtual environment for AI features.
- An Expo-compatible device, emulator or development build appropriate for the supplied SDK.

### 1. Install JavaScript dependencies

From the repository root:

```bash
npm install
cd findit
npm install
cd backend_findit
npm install
```

Keep the supplied package manifests and lockfiles when reproducing the existing environment. Additional setup may be needed for the native build and older Expo SDK.

### 2. Configure the backend

Create `findit/backend_findit/.env` locally. Example values for development:

```dotenv
MONGODB_URI=mongodb://127.0.0.1:27017/tracemate
JWT_SECRET=replace_with_your_own_random_secret
PORT=5000
PYTHON_API_URL=http://127.0.0.1:5001
```

Replace the example values for your own authorized environment. Never commit real keys, connection credentials or tokens.

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string. |
| `JWT_SECRET` | JWT signing and verification secret. |
| `PORT` | Backend port; default 5000. |
| `PYTHON_API_URL` | Python matching service address; default local port 5001. |
| `DEEPFACE_API_KEY` | Optional key referenced by the existing integration code. |

### 3. Start the NLP matching service

From `findit/backend_findit/`, use a Python virtual environment. The supplied requirements file is focused on captioning and does not list every dependency imported by the NLP server.

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install flask flask-cors nltk scikit-learn numpy python-dotenv
python matching.py
```

The original matching service uses port 5001 and attempts to download its NLTK resources at startup. A network connection and compatible dependency versions are required.

For local captioning, the original `requirements.txt` contains PyTorch, Transformers, Pillow and additional model-related dependencies. Install them in a compatible environment after checking hardware and package compatibility; the local BLIP-2 helper expects a `python` executable and access to the model weights.

The separate face-comparison prototype also uses port 5001; it cannot run alongside the NLP service on the same host and port without configuration changes. Its extra dependencies are not fully declared in the supplied requirements file.

### 4. Start the backend

In another Terminal, from `findit/backend_findit/`:

```bash
npm start
```

The API defaults to port 5000. A simple connectivity check is available through the existing `/api-test` route.

```bash
curl http://localhost:5000/api-test
```

### 5. Launch the mobile application

Review `findit/config.js` and set the service addresses for your own development machine. The current code uses `API_HOST`, `API_PORT` and a hardcoded local IP fallback. The device must be able to reach the backend.

The source also references configurable caption and external model services, including `BLIP2_API_URL`, `EXPO_PUBLIC_STABILITY_API_KEY`, `STABILITY_API_KEY` and `EXPO_PUBLIC_HUGGING_FACE_API_KEY`. The existing hardcoded service URLs may no longer work. Avoid putting live provider credentials in mobile bundles; public Expo variables, application source and client logs are not secure secret storage.

From `findit/`:

```bash
npx expo start
```

Use a compatible simulator or development build to evaluate the project. Native build support depends on the Expo, Android and device tooling available in your environment.

## API reference

The following is a selection of routes implemented in `findit/backend_findit/app.js`.

| Method | Endpoint | Function |
| --- | --- | --- |
| POST | `/register` | Register an account. |
| POST | `/login` | Authenticate an account. |
| GET / PUT | `/profile/:userId` | Retrieve or update profile information. |
| POST | `/lostitem` | Create a lost-item report. |
| POST | `/reportfound` | Create a found-item report. |
| GET | `/lostitem/:id` | Retrieve a lost-item record. |
| GET | `/founditem/:id` | Retrieve a found-item record. |
| GET | `/user-matches/:userId` | Retrieve potential matches for a user. |
| GET | `/api/notifications/:userId` | Retrieve notifications. |
| PUT | `/api/notifications/:notificationId/read` | Mark a notification as read. |
| POST | `/api/match` | Forward a description comparison request. |
| GET | `/api/messages/:userId/:otherUserId` | Retrieve conversation messages. |
| POST | `/api/messages` | Submit a message. |
| GET | `/api/dashboard/stats` | Retrieve dashboard statistics. |
| POST | `/return-item` | Record an item return. |
| GET | `/returned-items` | Retrieve returned-item records. |
| POST | `/api/generate-caption` | Request a caption for an uploaded image. |

The Python text-matching service exposes `POST /match` and `GET /health`. Socket.io includes room joining and message events. Refer to the existing route handlers and data models for exact payload fields, authentication requirements and response shapes.

## Prototype boundaries and deployment considerations

- Use synthetic or de-identified reports and images for demonstrations. The supplied screenshot contains location details that require review before a public upload.
- Text similarity is not an identity or ownership check. A candidate match should be verified through an appropriate return workflow.
- External endpoints, package compatibility and trained-model availability have not been verified by running this repository.
- The server includes permissive CORS and diagnostic logging, including request headers and a MongoDB connection string log. The client includes an API-key log. Review and harden these paths before connecting real accounts or credentials.
- Authentication exists for selected routes; do not assume every route is access-controlled.
- The Android archive includes the original development debug keystore. Do not use it to sign a production app.
- Face-comparison and person-reporting files represent sensitive prototype features; the application is not suitable for identifying unknown individuals or replacing authorized missing-person procedures.
- The original external demo link and academic report were not bundled in the archive, and no uploaded screenshot or performance result has been fabricated.

## Project maintainer

**Fatima Ali**  
BSc Artificial Intelligence and Data Science  
Middlesex University Dubai
