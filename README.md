# Live Drawing App

Students draw or type on their own devices, and the teacher sees every student's board live on one page.

<img width="1470" alt="image" src="https://github.com/user-attachments/assets/04fcf624-a78e-4078-8dde-c3d2f035c39c" />

String no longer runs a shared copy of this app. To use it with a class, [deploy your own](#deploy-your-own). It needs no database and no accounts.

## What it does

- The teacher opens `/console` and gets a session code, a QR code and a link to share.
- Students join with a name and the code. Each gets a board with four colours, an adjustable brush, an eraser, undo, redo and clear.
- Students can also send a typed response of up to 1,000 characters. The teacher's page shows the first 300 characters of the latest one.
- Several teachers can run separate sessions on the same copy at once.

| Page | Address |
|---|---|
| Teacher | `/console` |
| Student sign-in | `/` |

## Deploy your own

### Option 1: Render (no coding)

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/String-sg/live-drawing-app)

1. Click the button and sign in to Render, or create an account.
2. Enter any name if it asks for a Blueprint name, check that the plan says **Free**, then click **Deploy Blueprint**. The settings come from [`render.yaml`](render.yaml), including the Singapore region.
3. When the service is live, open the address Render gives you and add `/console` to the end. That is your teacher page.
4. Try it once before class: scan the QR code with your phone, join, and draw something.

What to expect on [Render's free plan](https://render.com/docs/free) (checked December 2026):

- It goes to sleep after 15 minutes without traffic and takes about a minute to wake. Open your teacher page a few minutes before the lesson.
- Render can restart a free service at any time, which ends any session in progress.
- You get 750 running hours a month for all the free services in your workspace.
- You get [5 GB of outgoing data a month](https://render.com/docs/outbound-bandwidth). The app resends every board every few seconds, so a full class drawing a lot can use several GB in an hour. Past the limit, Render suspends your free services until next month, or bills you if you've added a card. Check your usage after the first lesson.

Code changes in this repository don't redeploy your copy. To get them, open your service in Render and choose **Manual Deploy**, then **Deploy latest commit**. Do it outside lesson time, because it ends any session in progress.

To change the app itself, fork this repository (make your own copy on GitHub), then choose **New > Blueprint** in Render and connect your fork. The button above always deploys String's version.

### Option 2: Railway

1. Sign in to GitHub and click **Fork** at the top of this page to make your own copy.
2. At [railway.com/new](https://railway.com/new), choose **Deploy from GitHub repo** and pick your fork.
3. In the service's settings, under **Networking**, choose **Generate Domain**.
4. Open that address with `/console` on the end.

Leave the number of replicas (running copies) at 1, or students may not reach your session. See [Railway's pricing](https://docs.railway.com/pricing/plans) for the current trial, free and paid limits.

### Option 3: your own computer or server

You need [Git](https://git-scm.com/downloads) and [Node.js](https://nodejs.org/) 22, 24 or 26.

```bash
git clone https://github.com/String-sg/live-drawing-app.git
cd live-drawing-app
npm install
npm start
```

Open [http://localhost:3000/console](http://localhost:3000/console).

To let students on the same Wi-Fi join, open the teacher page with your computer's network address instead of `localhost`, for example `http://192.168.1.20:3000/console`. It's the IP address in your computer's Wi-Fi settings. The QR code and link copy whatever address you opened. Some school networks stop devices from reaching each other, so test it in the classroom first.

On a public server, put the app behind HTTPS. If you use nginx, it has to pass WebSocket connections through: see [Socket.IO's reverse proxy guide](https://socket.io/docs/v4/reverse-proxy/).

### Other hosts

Any host that keeps one Node.js process running will do. Build with `npm install`, start with `npm start`, and let the host set `PORT`. If the host asks for a health check path, use `/health`.

Run **one instance only**. Sessions live in that process's memory, so with two instances a teacher and their students can end up on different ones. This also rules out GitHub Pages, which only serves static files, and serverless functions.

### Settings

Both are optional environment variables.

| Name | What it does |
|---|---|
| `PORT` | Port to listen on. The default is 3000, and most hosts set it for you. |
| `GA_MEASUREMENT_ID` | Your own Google Analytics ID, such as `G-XXXXXXXXXX`. Analytics stays off if you leave this out. If you set it, Google gets usage data from students' browsers too. |

## Before you use it with students

- **Nothing is saved.** A student's drawing and typed response disappear, from your page too, when they refresh or close theirs. Everything goes when the session ends. Take screenshots while students are still connected.
- **Keep the teacher page open.** If you close or refresh it, or it loses its connection, the session ends and students go back to the sign-in page. You then get a new code.
- **Each student needs a different name.** Two students with the same name share one board.
- **There are no passwords.** Anyone with the code can join, and anyone with your site's address can open `/console` and start their own session.
- **Names appear in your host's logs.** The server logs each name as students join, draw and leave. Ask students to use initials or class numbers, and follow your school's rules on student data.
- **The teacher page loads its QR code library from jsDelivr.** If your network blocks it, share the code or link instead.

## Troubleshooting

| Problem | Try this |
|---|---|
| The page takes a minute to load | A free host is waking up. Wait, then reload. |
| Students see "The teacher has ended the session" | The code is mistyped or old, or the teacher page was closed or refreshed. Check it against the code now on the teacher page. |
| Students can't open the link | It may start with `localhost`, which only works on your own computer. Open the teacher page with your public or network address. |
| The page loads but nobody appears | The network or proxy may be blocking live connections. Try another network, or check the proxy guide above. |

## Working on the code

```
public/login.html     Student sign-in
public/student.html   Student board
public/teacher.html   Teacher page
public/styles.css     Styles
server.js             Express and Socket.IO server
render.yaml           Settings for the Render button
```

Ideas not built yet: teacher annotations on student boards, saving or exporting boards, and sign-in for teachers.

## Credits

Kuang Wen built the first version in June 2025. Text responses, analytics and the mobile toolbar were added in March 2026.

## License

MIT License. Contributions are welcome.
