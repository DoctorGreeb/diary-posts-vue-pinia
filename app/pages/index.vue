<template>
    <h1>Дневник</h1>

    <div class="posts">
        <div class="post-main">
            <p>Количество постов: {{ store.amountPosts() }}</p>
            <div class="comment post">
                <input class="comment-list input" v-model="newPost" type="text" placeholder="Новый пост ...">
                <button class="comment-list button blue" @click="addPost">Добавить</button>
            </div>


            <div class="post" v-for="post in store.posts" :key="post.id">
                <p class="post-content">{{ post.content }}</p>
                <hr>

                <div class="post-controls">
                    <button class="comment-list button blue" @click="toggleComments(post.id)">
                        {{ post.showComments ? 'Скрыть' : 'Комментарии' }}
                    </button>
                    <p class="amount-comments">Количество комментариев: {{ post.comments.length }}</p>
                    <button class="comment-list button blue" @click="store.editPost(post.id)">Изменить</button>
                    <button class="comment-list button" @click="store.deletePost(post.id)">Удалить</button>
                </div>


                <div v-if="post.showComments" class="comments">

                    <div class="comment">
                        <input class="comment-list input" v-model="post.newComment" type="text"
                            placeholder="Введите комментарий...">
                        <button class="comment-list button blue"
                            @click="addComment(post.id, post.newComment)">Добавить</button>
                    </div>


                    <div v-for="(comment, index) in post.comments" :key="index">
                        <div class="comment">
                            <div class="comment-list size comment-content">{{ comment }}</div>
                            <button class="comment-list button" @click="store.deleteComment(post.id, index)">Удалить</button>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { usePostsStore } from '../../stores/posts'


const store = usePostsStore()
const newPost = ref('')


function addPost() {
    store.addPost(newPost.value)
    newPost.value = ''

    const lastPost = store.posts[store.posts.length - 1]
    if (lastPost) {
        lastPost.showComments = false
        lastPost.newComment = ''
    }
}

function deletePost(id: number) {
    store.deletePost(id)
}

function toggleComments(postId: number) {
    const post = store.posts.find(p => p.id === postId)
    if (post) post.showComments = !post.showComments
}

function addComment(postId: number, comment: string) {
    store.addComment(postId, comment)
    const post = store.posts.find(p => p.id === postId)
    if (post) post.newComment = ''
}

store.posts.forEach(p => {
    if (p.showComments === undefined) p.showComments = false
    if (p.newComment === undefined) p.newComment = ''
})
</script>

<style scoped>


.post {
    border: 1px solid #ccc;
    margin-bottom: 1rem;
    border-radius: 6px;
    width: 600px;
    background-color: white;
}

.post-controls {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    margin-left: 1rem;
}

.comment-list {
    border: 1px solid #ccc;
    padding: 0.5rem;
    margin-bottom: 1rem;
    border-radius: 6px;
}

.comment-list.size {
    width: 100%;
}

.comment-list.input {
    width: 100%;
    white-space: normal;
}

.comment-list.button {
    background-color: lightcoral;
    margin-right: 1rem;
}

.comment-list.button.blue {
    background-color: lightblue;
}

.comment {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 1rem;
}

.comment.post {
    padding-top: 1rem;
}

.amount-comments {
    margin-left: auto;
    padding-bottom: 1rem;
}

.posts {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    align-items: center;
}
button {
    border: none;
    cursor: pointer;
}

.post-content, .comment-content {
      overflow-wrap: break-word;
      word-wrap: break-word;
      hyphens: auto;
      white-space: pre-wrap;
      margin-left: 1rem;
}
input {
    margin-left: 1rem;

}
hr {
    margin-left: 1rem;
    margin-right: 1rem;
    border-color: white;
}
</style>