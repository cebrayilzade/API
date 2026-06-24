


const commentsContainer = document.getElementById("commentsContainer")


fetch("https://dummyjson.com/comments")
.then(res => {
  return res.json()
})
.then(data => {
  data.comments.forEach((comment, index) => {
    commentsContainer.innerHTML += createCard(comment, index)
})
    
  });







const gradients = [
  "from-pink-500 to-purple-500",
  "from-cyan-500 to-blue-500",
  "from-orange-500 to-red-500",
  "from-green-500 to-emerald-500",
  "from-fuchsia-500 to-indigo-500",
  "from-yellow-400 to-orange-500"
]



function createCard(item, index) {

  const gradient = gradients[index % gradients.length]

  return `

    <div class="group bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl hover:scale-105 transition duration-500 hover:border-white/30">

      <!-- Top -->
      <div class="flex items-center justify-between">

        <div class="flex items-center gap-4">

          <!-- Avatar -->
          <div class="w-16 h-16 rounded-2xl bg-gradient-to-br ${gradient}
                      flex items-center justify-center
                      text-white text-2xl font-black shadow-lg">

            ${item.user.fullName.charAt(0)}

          </div>

          <!-- User Info -->
          <div>

            <h2 class="text-white text-xl font-bold">
              ${item.user.fullName}
            </h2>

            <p class="text-gray-300">
              @${item.user.username}
            </p>

          </div>

        </div>

        <!-- Comment ID -->
        <div class="bg-white/10 px-3 py-2 rounded-xl text-gray-200 text-sm">
          #${item.id}
        </div>

      </div>



      <!-- Comment -->
      <div class="mt-6">

        <p class="text-gray-100 text-lg leading-relaxed">
          "${item.body}"
        </p>

      </div>



      <!-- Bottom -->
      <div class="mt-8 flex items-center justify-between">

        <!-- Post -->
        <div class="bg-black/20 px-4 py-2 rounded-xl">

          <p class="text-gray-400 text-xs">
            POST ID
          </p>

          <h3 class="text-white font-bold">
            ${item.postId}
          </h3>

        </div>



        <!-- Likes -->
        <div class="flex items-center gap-2 bg-pink-500/20 text-pink-300 px-5 py-3 rounded-2xl border border-pink-500/20">

          ❤️

          <span class="font-bold">
            ${item.likes}
          </span>

        </div>

      </div>

    </div>

  `
}

const btn = document.getElementById("createBtn");


let commentss = {
  "body": "What a powerful argumentt!",
  "postId": 233,
  "likes": 0,
  "user": {
    "id": 145,
    "username": "lukec",
    "fullName": "Luke Cooper"
  }

}

fetch("https://dummyjson.com/comments/", {
  method: "post",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(commentss)
})
.then(res => res.json())
.then(data => console.log(data));








