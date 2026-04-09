# TTB Workout App

A full-stack fitness tracking app for Tambaram ThunderBolts with real-time metrics, map integration, and social sharing.

## Features

- User authentication (signup/login with mobile)
- Real-time step, calorie, and distance tracking
- Interactive Google Maps for location and routes
- Manual workout scheduler
- Social media sharing (WhatsApp, Instagram)

## Setup

1. Install Node.js (https://nodejs.org/)
2. Install MongoDB (https://www.mongodb.com/try/download/community)
3. Clone or download the project
4. Run `npm install` to install dependencies
5. Update `.env` file with your MongoDB URI, JWT secret, and Google Maps API key
6. Start MongoDB service
7. Run `npm start` to start the server
8. Open http://localhost:3000 in your browser

## Environment Variables

- `MONGODB_URI`: MongoDB connection string (default: mongodb://localhost:27017/ttb-workout)
- `JWT_SECRET`: Secret key for JWT tokens
- `GOOGLE_MAPS_API_KEY`: API key for Google Maps (get from Google Cloud Console)

## API Endpoints

- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/workouts` - Get user workouts
- `POST /api/workouts` - Add new workout
- `POST /api/workouts/update-metrics` - Update fitness metrics

# TTB Workout App

A full-stack **real-time fitness tracking app** for Tambaram ThunderBolts with live step counting, calorie tracking, and distance measurement.

## 🌟 Features

- **Real-Time Step Tracking**: Advanced motion detection using device accelerometer
- **Live Calories Burned**: Instant calorie calculation (~0.04 cal per step)
- **Real-Time Distance**: Precise distance measurement (0.75m per step)
- **Pace Tracking**: Automatic minutes per kilometer calculation
- **WebSocket Sync**: Real-time updates across multiple devices
- **User Authentication**: Secure signup/login with JWT
- **Interactive Maps**: Google Maps integration for location tracking
- **Social Sharing**: WhatsApp and social media integration
- **Responsive Design**: Works on mobile and desktop

## 🚀 Quick Start (Local Development)

```bash
# Clone the repository
git clone <repository-url>
cd ttb-workout-app

# Install dependencies
npm install

# Start the development server
npm run dev

# Open http://localhost:3000
```

## 🌐 Public Deployment

### Option 1: Railway (Recommended - Free Tier Available)

1. **Create Railway Account**: Go to [railway.app](https://railway.app)
2. **Connect Repository**: Link your GitHub repository
3. **Automatic Deployment**: Railway will detect Node.js and deploy automatically
4. **Environment Variables**: Set the following in Railway dashboard:
   ```
   NODE_ENV=production
   MONGODB_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_secure_jwt_secret
   GOOGLE_MAPS_API_KEY=your_google_maps_api_key
   ```

### Option 2: Render

1. **Create Render Account**: Go to [render.com](https://render.com)
2. **Create Web Service**: Connect your repository
3. **Configure Build & Start**:
   - Build Command: `npm install`
   - Start Command: `npm start`
4. **Add Environment Variables**: Same as above

### Option 3: Heroku

1. **Create Heroku Account**: Go to [heroku.com](https://heroku.com)
2. **Install Heroku CLI**: `npm install -g heroku`
3. **Login & Create App**:
   ```bash
   heroku login
   heroku create ttb-workout-app
   ```
4. **Set Environment Variables**:
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set MONGODB_URI=your_mongodb_atlas_uri
   heroku config:set JWT_SECRET=your_jwt_secret
   heroku config:set GOOGLE_MAPS_API_KEY=your_maps_key
   ```
5. **Deploy**:
   ```bash
   git push heroku main
   ```

### Option 4: Docker Deployment

```bash
# Build Docker image
docker build -t ttb-workout-app .

# Run container
docker run -p 3000:3000 -e MONGODB_URI=your_uri -e JWT_SECRET=your_secret ttb-workout-app
```

## 🗄️ Database Setup

### MongoDB Atlas (Recommended for Production)

1. **Create Account**: [mongodb.com/atlas](https://mongodb.com/atlas)
2. **Create Cluster**: Choose free tier
3. **Create Database User**: Set username/password
4. **Whitelist IP**: Add `0.0.0.0/0` for public access
5. **Get Connection String**: Format:
   ```
   mongodb+srv://username:password@cluster.mongodb.net/database_name?retryWrites=true&w=majority
   ```

### Local MongoDB (Development)

```bash
# Install MongoDB locally
# Windows: https://docs.mongodb.com/manual/tutorial/install-mongodb-on-windows/
# macOS: brew install mongodb-community
# Linux: Follow official documentation

# Start MongoDB
mongod

# Connection string: mongodb://localhost:27017/ttb-workout
```

## 🔧 Environment Variables

Create a `.env` file in the root directory:

```env
NODE_ENV=production
PORT=3000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/ttb-workout
JWT_SECRET=your_super_secure_jwt_secret_here
GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

## 📱 Usage

1. **Sign Up/Login**: Create account with mobile number
2. **Start Tracking**: Click "Start Tracking" button
3. **Walk/Run**: Move with your device to count steps
4. **Real-Time Updates**: Watch steps, calories, and distance update live
5. **View Pace**: See your minutes per kilometer after 100m
6. **Stop Tracking**: Click "Stop Tracking" to end session

## 🛠️ Technologies

- **Backend**: Node.js, Express, Socket.IO
- **Database**: MongoDB with Mongoose
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Real-Time**: WebSocket communication
- **Authentication**: JWT tokens
- **Maps**: Google Maps API
- **Deployment**: Docker, Railway, Render, Heroku

## 🌍 Browser Support

- **Mobile**: iOS Safari 12+, Android Chrome 70+
- **Desktop**: Chrome 70+, Firefox 65+, Safari 12+
- **Requirements**: DeviceMotion API support for step tracking

## 📊 API Endpoints

- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User authentication
- `GET /api/workouts` - Get user workouts
- `POST /api/workouts` - Create new workout
- `POST /api/workouts/update-metrics` - Update fitness metrics

## 🔌 WebSocket Events

- `start-step-tracking` - Begin step tracking
- `step-update` - Real-time step/calorie/distance updates
- `connect/disconnect` - Connection status

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit pull request

## 📄 License

MIT License - see LICENSE file for details

## 👥 Support

For support or questions:
- Create an issue on GitHub
- Contact the TTB development team

---

**Built with ❤️ by Tambaram ThunderBolts** ⚡