import { useState, useEffect } from "react";
import postsData from "../posts.json";
import Article from "../components/Article";
import Search from "../components/Search";

function Homepage() {
    const [posts, setPosts] = useState(postsData);
    const [totalPosts, setTotalPosts] = useState(0);

    const onSearchChange = (value) => {
        const filteredPosts = postsData.filter(item => item.title.includes(value));
        setPosts(filteredPosts);
        setTotalPosts(filteredPosts.length);
    };

    /*
    useEffect(() => {
        //component didmount yaitu setiap ngeload maka dijalankan code dibawah  
        console.log("render");

        return() => {
            //component willunmount yaitu menjalankan code dibawah ini
            console.log("cleanup")
        };
    }, [posts]); // [] untuk menjalankan didmount sekali, jika ada isinya maka menjadi fungsi update / component didupdate  
    */

    return (
        <>
            <h1>Simple Blog</h1>
            <Search onSearchChange={onSearchChange} totalPosts={totalPosts}/>
            {posts.map((props, index) => (
                <Article {...props} key={index}/>
            ))}
        </>
    )
}

export default Homepage;