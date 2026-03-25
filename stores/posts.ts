import { defineStore } from "pinia";
import { ref, watch } from "vue";

interface Post {
  id: number;
  content: string;
  comments: string[];
  showComments?: boolean;
  newComment: string;
}

export const usePostsStore = defineStore("posts", () => {
  const posts = ref<Post[]>([]);

  const store = usePostsStore();
  onMounted(() => {
    const saved = localStorage.getItem("posts");
    if (saved) store.posts = JSON.parse(saved);

    watch(
      () => store.posts,
      (newPosts) => localStorage.setItem("posts", JSON.stringify(newPosts)),
      { deep: true },
    );
  });

  function addPost(content: string) {
    posts.value.push({
      id: Date.now(),
      content,
      comments: [],
      showComments: false,
      newComment: "",
    });
  }

  function deletePost(id: number) {
    posts.value = posts.value.filter((p) => p.id !== id);
  }

  function editPost(id: number) {
    const post = posts.value.find((p) => p.id === id);
    if (post) {
      const newContent = prompt("Изменить содержимое:", post.content);
      if (newContent !== null) post.content = newContent;
    }
  }
  function amountPosts() {
    return posts.value.length;
  }

  function openComments(postId: number) {
    const comments = prompt("Комментарии:", "");
    if (comments !== null) pushComment(postId, comments);
  }
  function pushComment(postId: number, comment: string) {
    const post = posts.value.find((p) => p.id === postId);
    if (post) post.comments.push(comment);
  }

  function addComment(postId: number, comment: string) {
    const post = posts.value.find((p) => p.id === postId);
    if (post && comment.trim()) post.comments.push(comment.trim());
  }

  function deleteComment(postId: number, index: number) {
    const post = posts.value.find((p) => p.id === postId);
    if (post) post.comments.splice(index, 1);
  }

  return {
    posts,
    addPost,
    editPost,
    deletePost,
    amountPosts,
    openComments,
    pushComment,
    addComment,
    deleteComment,
  };
});
