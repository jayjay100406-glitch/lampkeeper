// 온라인 협동용 Firebase 설정.
// Firebase 콘솔 > 프로젝트 설정 > 일반 > 내 앱(웹 앱 </>)에 나오는 firebaseConfig 값.
// 이 값들은 웹페이지에 원래 공개되는 값이라 깃허브에 올려도 된다. 보안은 database.rules.json 규칙이 맡는다.
// databaseURL: Realtime Database를 미국(us-central1)에 만들면 아래 주소 그대로.
// 다른 지역에 만들었다면 Realtime Database 화면 맨 위에 나오는 주소로 바꾼다.
window.LK_FIREBASE = {
  apiKey: "AIzaSyAWW9lcXDXELUHW2-0N1TUZ5LoaIhw0qdQ",
  authDomain: "lampkeeper-585c4.firebaseapp.com",
  databaseURL: "https://lampkeeper-585c4-default-rtdb.firebaseio.com",
  projectId: "lampkeeper-585c4",
  storageBucket: "lampkeeper-585c4.firebasestorage.app",
  messagingSenderId: "551885221347",
  appId: "1:551885221347:web:2bdf8ff4da73af808f44d6"
};
