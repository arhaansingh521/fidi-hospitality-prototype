# FiDi Hospitality Website Prototype

A full-stack website prototype inspired by FiDi Hospitality, built as a development project.

## Technologies Used

**Frontend**
- Next.js
- React
- TypeScript
- Tailwind CSS

**Backend**
- Python
- Django
- Django REST Framework
- SQLite

## Features

- Multi-page website with Home, Who We Are, Venues, Services, Catering, and Contact pages
- Responsive navigation and page layouts
- Hero image slideshow
- Contact form connected to a Django REST API
- Inquiry submissions stored in a SQLite database

## Project Structure

```text
fidi-hospitality-prototype/
├── backend/
│   ├── config/
│   ├── inquiries/
│   ├── manage.py
│   └── requirements.txt
├── public/
├── src/
│   └── app/
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Python

### Frontend Setup

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create and activate a virtual environment:

```bash
python -m venv venv
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### Environment Variables

Create a `.env` file inside the `backend/` directory.

Generate a Django secret key by running this command from the backend directory (with your virtual environment activated):

```bash
python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```

Copy the generated key into your `.env` file:

```env
DJANGO_SECRET_KEY=your-generated-secret-key
```

**Important:** Never commit your `.env` file or share your secret key publicly. Each developer should generate their own key.

Apply database migrations:

```bash
python manage.py migrate
```

Start the Django development server:

```bash
python manage.py runserver
```

The backend API will be available at:

`http://127.0.0.1:8000/api/inquiries/`

## Screenshots

### Homepage
![Homepage](screenshots/homepage.png)

### Get In Touch
![Get In Touch](screenshots/get-in-touch.png)

### About
![About](screenshots/why-partner.png)

### Services
![Services](screenshots/services.png)

### Venues
![Venues](screenshots/venues.png)

### Catering
![Catering](screenshots/catering.png)

### Contact
![Contact](screenshots/contact-form.png)

## Notes

This project is a prototype intended for demonstration and development purposes. It is not configured for production deployment.