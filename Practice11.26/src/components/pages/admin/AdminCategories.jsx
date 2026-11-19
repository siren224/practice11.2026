import { useCategories } from "../../../hooks/useCategories.js";

function AdminCategories() {
    const { categories } = useCategories();
    return <pre>{JSON.stringify(categories, null, 2)}</pre>;
}

export default AdminCategories;