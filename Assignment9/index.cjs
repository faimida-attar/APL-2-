// Simulated database
const users = [
  { id: 1, name: "Sneha" },
  { id: 2, name: "Ravi" },
  { id: 3, name: "Priya" },
];

// Function to fetch user by ID with callback
function getUserById(id, callback) {
  setTimeout(() => {
    const user = users.find(u => u.id === id);
    if (user) {
      callback(null, user); // first parameter null for no error
    } else {
      callback(`User with ID ${id} not found`, null);
    }
  }, 1000); // simulate async delay
}

// Function to fetch posts of user with callback
const posts = [
  { userId: 1, title: "React Project" },
  { userId: 2, title: "Node.js App" },
  { userId: 1, title: "MERN Stack App" },
];

function getPostsByUser(userId, callback) {
  setTimeout(() => {
    const userPosts = posts.filter(p => p.userId === userId);
    if (userPosts.length > 0) {
      callback(null, userPosts);
    } else {
      callback(`No posts found for user ID ${userId}`, null);
    }
  }, 1000);
}

// Using callbacks to fetch user and their posts
const userId = 1;

getUserById(userId, (err, user) => {
  if (err) {
    console.log(err);
  } else {
    console.log("User found:", user);

    getPostsByUser(user.id, (err, userPosts) => {
      if (err) {
        console.log(err);
      } else {
        console.log("Posts by user:");
        userPosts.forEach(post => console.log("-", post.title));
      }
    });
  }
});
