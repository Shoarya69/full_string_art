<h1 align="center">🎨 Full Stack String Art</h1>
<h3 align="center">Turning Images into Mathematical Thread Masterpieces</h3>

<p align="center">
A full-stack SaaS-style web application that converts user-uploaded images into 
algorithmically generated circular string art using greedy optimization and image processing.
</p>

<p align="center">
<strong>Computer Vision • Greedy Algorithms • Geometry • JWT Security • Full Stack Architecture</strong>
</p>

<hr/>

<h2>🚀 Repository</h2>

<p>
🔗 <a href="https://github.com/Shoarya69/fullstack-string-art.git" target="_blank">
github.com/Shoarya69/fullstack-string-art
</a>
</p>

<p><em>Live demo not deployed yet — production-ready architecture included.</em></p>

<hr/>

<h2>🧠 System Workflow</h2>

<ol>
<li>User authentication (JWT-based)</li>
<li>Image upload to backend</li>
<li>OpenCV resizing to perfect square</li>
<li>Grayscale conversion</li>
<li>Contrast & brightness enhancement (Pillow)</li>
<li>Pixel error map generation</li>
<li>Circular nail coordinate calculation</li>
<li>Greedy line optimization</li>
<li>Output generation:
    <ul>
        <li>.txt line sequence</li>
        <li>Processed preview image</li>
        <li>JSON response for frontend rendering</li>
    </ul>
</li>
<li>Dynamic canvas rendering via React-Konva</li>
</ol>

<hr/>

<h2>🧮 Core Algorithm</h2>

<p>
The system minimizes pixel error iteratively using a greedy selection strategy.
</p>

<h3>Nail Placement</h3>

<pre>
angle = 2πi / PINS
x = center + radius * cos(angle)
y = center + radius * sin(angle)
</pre>

<h3>Line Selection</h3>

<pre>
lineError = sum(error[pixels_on_line])
</pre>

<p><strong>Highest error reduction wins.</strong></p>

<hr/>

<h2>📊 Adjustable Parameters</h2>

<ul>
<li>🔩 Nails: 100 – 900</li>
<li>🧵 Strings: 1000 – 5000</li>
<li>🎨 String Color</li>
<li>🎨 Background Color</li>
<li>⚡ Animation Speed</li>
<li>🎬 Step-by-step / Final Preview Mode</li>
</ul>

<hr/>

<h2>🖥 Frontend Stack</h2>

<ul>
<li>React + Vite + TypeScript</li>
<li>Tailwind CSS</li>
<li>Framer Motion</li>
<li>React-Konva (Canvas Rendering Engine)</li>
<li>Custom Auth Context</li>
<li>Toast Notification System</li>
</ul>

<p>
Canvas rendering dynamically animates nail connections with adjustable speed and preview control.
</p>

<hr/>

<h2>🔐 Backend Stack</h2>

<ul>
<li>Flask (Modular Architecture)</li>
<li>Custom JWT Implementation (1-hour expiry)</li>
<li>MySQL Database</li>
<li>Pillow & OpenCV</li>
</ul>

<h3>Authentication</h3>

<ul>
<li>JWT-based authentication</li>
<li>Protected API routes</li>
<li>Password hashing intentionally disabled for demonstration purposes.
Production configuration supports bcrypt.</li>
</ul>

<hr/>

<h2>📡 API Endpoints</h2>

<pre>
POST   /api/auth
POST   /api/register
POST   /api/logout
POST   /api/upload
POST   /api/process
GET    /api/dwimage
GET    /api/dwreport
GET    /api/dwjson
</pre>

<p>Custom global error handler blocks undefined routes.</p>

<hr/>

<h2>🗂 Architecture Overview</h2>

<pre>
backend/
  ├── modules/
  ├── jwt/
  ├── thread/        (Algorithm Engine)
  ├── static/
  └── templates/

frontend/
  ├── components/
  ├── pages/
  ├── contexts/
  └── services/

Dockerfile
docker-compose.yml
</pre>

<hr/>

<h2>☁ Production-Ready Features</h2>

<ul>
<li>Local image storage (development)</li>
<li>Cloudinary integration support</li>
<li>Docker containerization</li>
<li>Environment-based configuration</li>
</ul>

<hr/>

<h2>▶ Running Locally</h2>

<h3>Backend</h3>

<pre>
cd backend
python run.py
</pre>

<h3>Frontend</h3>

<pre>
cd frontend/Frontend_project
npm install
npm run dev
</pre>

<hr/>

<h2>📈 Performance Considerations</h2>

<ul>
<li>O(PINS²) line precomputation</li>
<li>O(MAX_LINES × PINS) greedy evaluation</li>
</ul>

<p>
High configurations (900 nails + 5000 strings) increase computation time significantly.
</p>

<hr/>

<h2>🔮 Future Improvements</h2>

<ul>
<li>Enable bcrypt password hashing</li>
<li>Add refresh token mechanism</li>
<li>Move heavy processing to background workers</li>
<li>WebSocket-based live progress</li>
<li>GPU acceleration for line scoring</li>
<li>Cloud deployment</li>
</ul>

<hr/>

<h2>🎯 Engineering Value</h2>

<p>
This project demonstrates:
</p>

<ul>
<li>Applied mathematics</li>
<li>Greedy optimization strategy</li>
<li>Image processing pipeline design</li>
<li>Secure backend API architecture</li>
<li>Interactive frontend rendering system</li>
</ul>

<hr/>

<h3 align="center">Built with logic, geometry, and computation.</h3>
