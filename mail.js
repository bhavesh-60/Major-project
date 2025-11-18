const firebaseConfig = {
    //   copy your firebase config informations
    apiKey: "AIzaSyCoZVA_XuKu1e6Qu3Mjne_aTy8kTsZetnI",
    authDomain: "present-2690e.firebaseapp.com",
    databaseURL: "https://present-2690e-default-rtdb.firebaseio.com",
    projectId: "present-2690e",
    storageBucket: "present-2690e.appspot.com",
    messagingSenderId: "463649430669",
    appId: "1:463649430669:web:9f6dcb4af8d974e97e96c4",
    measurementId: "G-YKD3EG2EHW"
  };
  

  firebase.initializeApp(firebaseConfig);
  
  const loginForm = document.getElementById("loginForm");
  const message = document.getElementById("message");
  
  // Reference to the RFID data in Firebase
  const rfidRef = firebase.database().ref("/scanned-cards");
  
  // Handle form submission
  loginForm.addEventListener("submit", function(event) {
      event.preventDefault(); // Prevent form submission
  
      // Get the username and password from the form
      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;
  
      // Example validation (replace with your own)
      if (username.trim() === "" || password.trim() === "") {
          showMessage("Please enter both username and password", "error");
          return;
      }
  
      // Here you can add your login logic (e.g., sending data to server or Firebase)
      // For demonstration purposes, we just show a success message
      showMessage("Login successful!", "success");
  });
  
  // Function to display messages
  function showMessage(msg, type) {
      message.innerText = msg;
      message.className = "message " + type;
      message.style.display = "block";
  
      // Hide the message after 3 seconds
      setTimeout(() => {
          message.style.display = "none";
      }, 3000);
  }
  
  // Listen for changes in RFID data
  rfidRef.on("child_added", function(snapshot) {
      const cardData = snapshot.val();
  
      if (cardData && isRecentCard(cardData.timestamp)) {
          // If RFID data is present and card is scanned within the last minute, enable the login form
          loginForm.style.display = "block";
  
          // Start a timer for 5 minutes
          setTimeout(() => {
              loginForm.style.display = "none"; // Disable the login form after 5 minutes
              message.innerText = "Login session expired. Please scan your card again to login.";
              message.className = "message error";
              message.style.display = "block";
          }, 5 * 60 * 1000); // 5 minutes in milliseconds
      } else {
          // If no recent RFID data is present, disable the login form
          loginForm.style.display = "none";
          message.innerText = "No recent RFID data received. Please try again later.";
          message.className = "message error";
          message.style.display = "block";
      }
  });
  
  // Function to check if the card scan is recent (within the last minute)
  function isRecentCard(timestamp) {
      const now = Date.now();
      return (now - timestamp) <= (60 * 1000); // 1 minute in milliseconds
  }