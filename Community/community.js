
const demoPosts = [
  {
    id: 1,
    name: "Priya Sharma",
    avatar: "https://i.pravatar.cc/100?img=47",
    time: "12 minutes ago",
    room: "Civic Issues",
    content: "Has anyone else noticed the condition of this road near our society? It's getting difficult for two-wheelers, especially after the rain. Can we raise this issue together? 🚧",
    image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1000&q=85",
    tags: ["#RoadSafety", "#CivicIssues"],
    likes: 24,
    liked: false,
    comments: [
      {
        name: "Rahul Patil",
        avatar: "https://i.pravatar.cc/100?img=12",
        time: "8 min ago",
        text: "Yes! I travel through this road every day. The potholes are getting worse. 😕",
        reactions: "👍 4"
      },
      {
        name: "Ananya Mehta",
        avatar: "https://i.pravatar.cc/100?img=44",
        time: "5 min ago",
        text: "We should take clear pictures and submit a complaint to the municipal department.",
        reactions: "❤️ 3"
      },
      {
        name: "Priya Sharma",
        avatar: "https://i.pravatar.cc/100?img=47",
        time: "2 min ago",
        text: "Agreed. I'll collect a few more photos this evening. Anyone interested in helping?",
        reactions: "👏 2"
      }
    ]
  },
  {
    id: 2,
    name: "Rahul Patil",
    avatar: "https://i.pravatar.cc/100?img=12",
    time: "35 minutes ago",
    room: "Neighbourhood Watch",
    content: "A quick reminder to everyone: some street lights in our area aren't working. Please be careful while walking at night. Has anyone reported this yet? 💡",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1000&q=85",
    tags: ["#NeighbourhoodWatch", "#StreetLights"],
    likes: 38,
    liked: false,
    comments: [
      {
        name: "Neha Deshmukh",
        avatar: "https://i.pravatar.cc/100?img=68",
        time: "20 min ago",
        text: "The lights near the main crossing are also not working.",
        reactions: "👍 6"
      },
      {
        name: "Arjun Verma",
        avatar: "https://i.pravatar.cc/100?img=33",
        time: "14 min ago",
        text: "I think we should report the exact locations instead of just saying the lights are off.",
        reactions: "💯 3"
      }
    ]
  },
  {
    id: 3,
    name: "Ananya Mehta",
    avatar: "https://i.pravatar.cc/100?img=44",
    time: "1 hour ago",
    room: "Corruption",
    content: "I've been reading about how local public funds are allocated. Does anyone know where citizens can check official details about municipal spending? Transparency helps everyone. 📊",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1000&q=85",
    tags: ["#PublicSpending", "#Transparency"],
    likes: 31,
    liked: false,
    comments: [
      {
        name: "Sameer Kulkarni",
        avatar: "https://i.pravatar.cc/100?img=11",
        time: "42 min ago",
        text: "Good question. We should start with official government budget documents and public portals.",
        reactions: "👍 5"
      },
      {
        name: "Ananya Mehta",
        avatar: "https://i.pravatar.cc/100?img=44",
        time: "30 min ago",
        text: "Exactly! We need sources and documents before drawing conclusions.",
        reactions: "❤️ 4"
      }
    ]
  },
  {
    id: 4,
    name: "Arjun Verma",
    avatar: "https://i.pravatar.cc/100?img=33",
    time: "2 hours ago",
    room: "General Discussion",
    content: "Small idea for our community: what if we organised a Sunday cleanliness drive? 🌱 Even a few volunteers can make a difference. Who's interested?",
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=1000&q=85",
    tags: ["#Community", "#CleanNeighbourhood"],
    likes: 52,
    liked: false,
    comments: [
      {
        name: "Priya Sharma",
        avatar: "https://i.pravatar.cc/100?img=47",
        time: "1 hour ago",
        text: "Count me in! We can start near the community garden. 🙌",
        reactions: "❤️ 8"
      },
      {
        name: "Neha Deshmukh",
        avatar: "https://i.pravatar.cc/100?img=68",
        time: "48 min ago",
        text: "Great idea. Let's also ask people to bring reusable gloves and bags.",
        reactions: "👏 5"
      },
      {
        name: "Rahul Patil",
        avatar: "https://i.pravatar.cc/100?img=12",
        time: "25 min ago",
        text: "Sunday morning works for me. Let's decide the time!",
        reactions: "👍 3"
      }
    ]
  },
  {
    id: 5,
    name: "Neha Deshmukh",
    avatar: "https://i.pravatar.cc/100?img=68",
    time: "3 hours ago",
    room: "Civic Issues",
    content: "There should be more pedestrian crossings near busy roads and schools. Children's safety should be a priority. What changes would you like to see in our area? 🚸",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1000&q=85",
    tags: ["#RoadSafety", "#PublicSafety"],
    likes: 29,
    liked: false,
    comments: [
      {
        name: "Arjun Verma",
        avatar: "https://i.pravatar.cc/100?img=33",
        time: "2 hours ago",
        text: "A proper zebra crossing and speed breakers would help a lot.",
        reactions: "👍 4"
      },
      {
        name: "Priya Sharma",
        avatar: "https://i.pravatar.cc/100?img=47",
        time: "1 hour ago",
        text: "We should also request clear road signs near schools.",
        reactions: "❤️ 2"
      }
    ]
  },
  {
    id: 6,
    name: "Sameer Kulkarni",
    avatar: "https://i.pravatar.cc/100?img=11",
    time: "4 hours ago",
    room: "Neighbourhood Watch",
    content: "A useful reminder: if you witness an incident, prioritise your safety. Note down relevant details and contact the appropriate authorities. Avoid spreading unverified messages. 🙏",
    image: "https://images.unsplash.com/photo-1453873531674-2151bcd01707?w=1000&q=85",
    tags: ["#StayAware", "#CommunitySafety"],
    likes: 45,
    liked: false,
    comments: [
      {
        name: "Rahul Patil",
        avatar: "https://i.pravatar.cc/100?img=12",
        time: "3 hours ago",
        text: "Absolutely. Sharing verified information is important.",
        reactions: "💯 7"
      },
      {
        name: "Ananya Mehta",
        avatar: "https://i.pravatar.cc/100?img=44",
        time: "2 hours ago",
        text: "And we should never share someone's private details publicly.",
        reactions: "👍 5"
      }
    ]
  }
];

const STORAGE_KEY = "connectCommunityPosts";

let userPosts = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
let posts = [...userPosts, ...demoPosts];

let activeRoom = "All Posts";
let searchTerm = "";
let sortMode = "latest";

const postsContainer = document.getElementById("postsContainer");
const postForm = document.getElementById("postForm");
const postContent = document.getElementById("postContent");
const postRoom = document.getElementById("postRoom");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const emptyState = document.getElementById("emptyState");
const postCount = document.getElementById("postCount");
const emojiPicker = document.getElementById("emojiPicker");

// Escape user-entered text before inserting it into HTML.
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function safeImageURL(url) {
  try {
    const parsed = new URL(url);
    return ["https:", "http:"].includes(parsed.protocol) ? parsed.href : "";
  } catch {
    return "";
  }
}

function saveUserPosts() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(userPosts));
}

function formatContent(content) {
  // Removes accidental leading/trailing spaces and repeated blank lines.
  return escapeHTML(String(content).trim().replace(/\n{3,}/g, "\n\n"))
    .replace(/\n/g, "<br>");
}

function renderComments(comments) {
  return comments.map(comment => `
    <div class="comment">
      <img class="comment-avatar"
           src="${safeImageURL(comment.avatar) || "https://i.pravatar.cc/100?img=12"}"
           alt="">
      <div class="comment-bubble">
        <strong>
          ${escapeHTML(comment.name)}
          <span class="comment-time">${escapeHTML(comment.time || "Just now")}</span>
        </strong>
        <p>${formatContent(comment.text)}</p>
        ${comment.reactions ? `<div class="comment-reactions">${escapeHTML(comment.reactions)}</div>` : ""}
      </div>
    </div>
  `).join("");
}

function renderPost(post) {
  const imageURL = safeImageURL(post.image || "");
  const commentCount = post.comments.length;
  const liked = post.liked ? "liked" : "";

  return `
    <article class="post-card" data-id="${post.id}">
      <div class="post-header">
        <div class="post-author">
          <img class="post-avatar"
               src="${safeImageURL(post.avatar) || "https://i.pravatar.cc/100?img=12"}"
               alt="${escapeHTML(post.name)}">

          <div class="post-author-info">
            <strong>${escapeHTML(post.name)}</strong>
            <div class="post-meta">
              <span>${escapeHTML(post.time)}</span>
              <span>·</span>
              <span class="post-room">${escapeHTML(post.room)}</span>
              <span>·</span>
              <i class="fa-solid fa-earth-asia"></i>
            </div>
          </div>
        </div>
        <button class="post-menu" title="More options" aria-label="More options">
          <i class="fa-solid fa-ellipsis"></i>
        </button>
      </div>

      <div class="post-content">${formatContent(post.content)}</div>

      ${imageURL ? `
        <img class="post-image"
             src="${imageURL}"
             alt="Photo shared in the community"
             loading="lazy"
             onerror="this.style.display='none'">
      ` : ""}

      ${post.tags && post.tags.length ? `
        <div class="post-tags">
          ${post.tags.map(tag => `<span class="post-tag">${escapeHTML(tag)}</span>`).join("")}
        </div>
      ` : ""}

      <div class="post-stats">
        <span>❤️ ${post.likes} reactions</span>
        <span>${commentCount} comments</span>
      </div>

      <div class="post-actions">
        <button class="action-button like-button ${liked}" data-action="like">
          <i class="fa-${post.liked ? "solid" : "regular"} fa-heart"></i>
          ${post.liked ? "Liked" : "Like"}
        </button>

        <button class="action-button" data-action="comment">
          <i class="fa-regular fa-comment"></i> Comment
        </button>

        <button class="action-button" data-action="share">
          <i class="fa-solid fa-share"></i> Share
        </button>
      </div>

      <div class="comment-area">
        <div class="comments-list">
          ${renderComments(post.comments)}
        </div>

        <form class="comment-form">
          <input type="text" name="comment"
                 maxlength="300"
                 placeholder="Write a comment... 💬"
                 required>
          <button type="submit" aria-label="Send comment">
            <i class="fa-solid fa-paper-plane"></i>
          </button>
        </form>
      </div>
    </article>
  `;
}

function getFilteredPosts() {
  let filtered = [...posts];

  if (activeRoom !== "All Posts") {
    filtered = filtered.filter(post => post.room === activeRoom);
  }

  if (searchTerm) {
    filtered = filtered.filter(post => {
      const searchableText = [
        post.name,
        post.content,
        post.room,
        ...(post.tags || []),
        ...post.comments.map(comment => comment.text)
      ].join(" ").toLowerCase();

      return searchableText.includes(searchTerm);
    });
  }

  if (sortMode === "popular") {
    filtered.sort((a, b) => b.likes - a.likes);
  } else {
    filtered.sort((a, b) => b.id - a.id);
  }

  return filtered;
}

function renderPosts() {
  const filteredPosts = getFilteredPosts();

  postsContainer.innerHTML = filteredPosts.map(renderPost).join("");

  emptyState.hidden = filteredPosts.length !== 0;

  postCount.textContent = `${filteredPosts.length} ${
    filteredPosts.length === 1 ? "discussion" : "discussions"
  }`;
}

// Room filters
document.getElementById("roomList").addEventListener("click", event => {
  const button = event.target.closest(".room-chip");
  if (!button) return;

  document.querySelectorAll(".room-chip").forEach(chip => {
    chip.classList.remove("active");
  });

  button.classList.add("active");
  activeRoom = button.dataset.room;

  renderPosts();
});

// Search posts
searchInput.addEventListener("input", event => {
  searchTerm = event.target.value.trim().toLowerCase();
  renderPosts();
});

// Sort posts
sortSelect.addEventListener("change", event => {
  sortMode = event.target.value;
  renderPosts();
});

// Create a new post
postForm.addEventListener("submit", event => {
  event.preventDefault();

  const content = postContent.value.trim();

  if (!content) {
    postContent.focus();
    return;
  }

  const newPost = {
    id: Date.now(),
    name: "You",
    avatar: "https://i.pravatar.cc/100?img=12",
    time: "Just now",
    room: postRoom.value,
    content,
    image: "",
    tags: [],
    likes: 0,
    liked: false,
    comments: []
  };

  userPosts.unshift(newPost);
  posts.unshift(newPost);

  saveUserPosts();

  postForm.reset();
  emojiPicker.hidden = true;

  activeRoom = "All Posts";
  document.querySelectorAll(".room-chip").forEach(chip => {
    chip.classList.toggle("active", chip.dataset.room === "All Posts");
  });

  searchInput.value = "";
  searchTerm = "";
  sortSelect.value = "latest";
  sortMode = "latest";

  renderPosts();

  window.scrollTo({
    top: document.querySelector(".feed-toolbar").offsetTop - 100,
    behavior: "smooth"
  });
});

// Emoji picker
document.getElementById("emojiButton").addEventListener("click", () => {
  emojiPicker.hidden = !emojiPicker.hidden;
});

emojiPicker.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;

  const start = postContent.selectionStart;
  const end = postContent.selectionEnd;
  const value = postContent.value;

  postContent.value =
    value.slice(0, start) + button.textContent + value.slice(end);

  postContent.focus();
  const cursor = start + button.textContent.length;
  postContent.setSelectionRange(cursor, cursor);
});

// Open composer
document.getElementById("focusPost").addEventListener("click", () => {
  postContent.focus();
  postContent.scrollIntoView({ behavior: "smooth", block: "center" });
});

// Post interactions
postsContainer.addEventListener("click", event => {
  const card = event.target.closest(".post-card");
  if (!card) return;

  const postId = Number(card.dataset.id);
  const post = posts.find(item => item.id === postId);
  if (!post) return;

  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;

  const action = actionButton.dataset.action;

  if (action === "like") {
    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;

    saveUserPosts();
    renderPosts();
  }

  if (action === "comment") {
    card.querySelector(".comment-form input").focus();
  }

  if (action === "share") {
    const shareText = `${post.name}: ${post.content}`;

    if (navigator.share) {
      navigator.share({
        title: "Connect Community",
        text: shareText
      }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(shareText)
        .then(() => alert("Post copied to clipboard!"))
        .catch(() => alert("Unable to copy this post."));
    } else {
      alert(shareText);
    }
  }
});

// Add comments
postsContainer.addEventListener("submit", event => {
  if (!event.target.classList.contains("comment-form")) return;

  event.preventDefault();

  const card = event.target.closest(".post-card");
  const postId = Number(card.dataset.id);
  const post = posts.find(item => item.id === postId);
  const input = event.target.querySelector("input");
  const commentText = input.value.trim();

  if (!commentText || !post) return;

  post.comments.push({
    name: "You",
    avatar: "https://i.pravatar.cc/100?img=12",
    time: "Just now",
    text: commentText,
    reactions: ""
  });

  saveUserPosts();
  renderPosts();
});

// Trending topics
document.querySelectorAll(".trend-item").forEach(button => {
  button.addEventListener("click", () => {
    searchInput.value = button.dataset.search;
    searchTerm = button.dataset.search.toLowerCase();

    activeRoom = "All Posts";
    document.querySelectorAll(".room-chip").forEach(chip => {
      chip.classList.toggle("active", chip.dataset.room === "All Posts");
    });

    renderPosts();
    document.querySelector(".feed-toolbar").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});

// Initial page render
renderPosts();
