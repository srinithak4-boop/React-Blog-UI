import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import PostCard from "./components/PostCard";
import posts from "./data/posts.json";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Header />
      <SearchBar search={search} setSearch={setSearch} />

      {filteredPosts.map((post) => (
        <PostCard
          key={post.id}
          title={post.title}
          description={post.description}
        />
      ))}
    </div>
  );
}

export default App;