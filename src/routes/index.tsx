import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { getApi } from "../services/api";
import { useState, useEffect } from "react";
import { LoadingSpinner } from "../components/LoadingSpinner";

export const Route = createFileRoute("/")({
  component: RouteComponent,
  loader: async ({ search }) => {
    console.log("Loader called with search:", search);
    try {
      const searchQuery = search?.q || "";
      const endpoint = searchQuery
        ? `/todos?q=${encodeURIComponent(searchQuery)}`
        : "/todos";
      console.log("API Endpoint:", endpoint);
      return await getApi(endpoint);
    } catch (error) {
      console.error("API Error:", error);
      throw error;
    }
  },
  validateSearch: (search: Record<string, unknown>) => {
    return {
      q: typeof search.q === "string" ? search.q : "",
    };
  },
});

function RouteComponent() {
  const data = Route.useLoaderData();
  const search = Route.useSearch();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState<string>(search?.q || "");

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchTerm !== (search?.q || "")) {
        navigate({ search: { q: searchTerm } });
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchTerm, search?.q, navigate]);

  if (!data) {
    return <LoadingSpinner />;
  }

  return (
    <div>
      <h1>Todo List</h1>
      <input
        type="text"
        placeholder="Search todos (API search with debounce)..."
        onChange={(e) => {
          const value = e.target.value;
          setSearchTerm(value);
        }}
        value={searchTerm}
        style={{
          padding: "8px",
          marginBottom: "16px",
          width: "300px",
          border: "1px solid #ccc",
          borderRadius: "4px",
        }}
      />

      <div>
        <h2>Todos ({data.length} found):</h2>
        {data.length === 0 ? (
          <p>No todos found matching "{searchTerm}"</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {data.map((todo: any) => (
              <li
                key={todo.id}
                style={{
                  padding: "8px",
                  margin: "4px 0",
                  border: "1px solid #eee",
                  borderRadius: "4px",
                  backgroundColor: todo.completed ? "#f0f8f0" : "#fff",
                }}
              >
                <strong>{todo.id}.</strong> {todo.title}
                {todo.completed && (
                  <span style={{ color: "green", marginLeft: "8px" }}>
                    ✓ Completed
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
