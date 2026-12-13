const BASE_URL = "https://dummyjson.com/posts";

export async function getPosts() {
    try {
        const response = await fetch(BASE_URL);
        if(!response.ok) {
            throw new Error("Fetch failed");
        }
        const data = await response.json();
        return data.posts;
    } catch (error) {
        console.error(error);
    }
}

export async function getPostById(id) {
    try {
        const response = await fetch(BASE_URL + "/" + id);
        if(!response.ok) {
            throw new Error("Fetch failed");
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error(error);
    }
}

export async function getPostsBySearch(query) {
    try {
        const response = await fetch(BASE_URL + "/search?q=" + query);
        if(!response.ok) {
            throw new Error("Fetch failed");
        }
        const data = await response.json();
        return data.posts;
    } catch (error) {
        console.error(error);
    }
}