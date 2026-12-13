import { useEffect, useState } from "react";
import { getPosts } from "../api/article-api";

export default function ArticlesPage() {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(true);
    const [query, setQuery] = useState("")
    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                setError("");
                const articleData = await getPosts();
                setArticles(articleData);
            } catch(error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };
        loadData();
        console.log(articles);
    }, []);
    return(
        <div>
            <input type="text" value={query} onChange={event => setQuery(event.currentTarget.value)}/>
            {/* Додати SearchParams */}
            {
                articles.map(article => <p key={article.id}>{article.title}</p>)
            }
        </div>
    )
}