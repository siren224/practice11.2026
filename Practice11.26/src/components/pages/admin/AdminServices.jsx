import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import ServicesTable from "../../admin/services/ServicesTable.jsx";
import ConfirmDialog from "../../ui/ConfirmDialog.jsx";
import { useServices } from "../../../hooks/useServices.js";
import PageHeader from "../../ui/PageHeader.jsx";
import Button from "../../ui/Button.jsx";
import DataState from "../../ui/DataState.jsx";

function AdminServices() {
  const navigate = useNavigate();
  const { services, loading, error, reload, removeService } = useServices();
  const [toDelete, setToDelete] = useState(null);
  const [deleteError, setDeleteError] = useState("");

  const handleDelete = (service) => {
    setDeleteError("");
    setToDelete(service);
  };

  async function confirmDelete() {
    try {
      await removeService(toDelete.id);
      setToDelete(null);
    } catch (err) {
      setDeleteError(err.message);
    }
  }

  return (
    <div>
      <PageHeader eyebrow="Каталог" title="Услуги">
        <Button
          onClick={() => navigate("/admin/services/new")}
          className="flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Добавить услугу
        </Button>
      </PageHeader>

      <div className="mt-6">
        <DataState
          loading={loading}
          error={error}
          empty={services.length === 0}
          emptyText="Услуг пока нет"
          errorTitle="Не удалось загрузить услуги"
          onRetry={reload}
        >
          <ServicesTable
            services={services}
            onEdit={(s) => navigate(`/admin/services/${s.id}/edit`)}
            onDelete={handleDelete}
          />
        </DataState>
      </div>

      {toDelete && (
        <ConfirmDialog
          title="Удалить услугу?"
          text={`Услуга «${toDelete.name}» будет удалена без возможности восстановления.`}
          error={deleteError}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  );
}

export default AdminServices;
