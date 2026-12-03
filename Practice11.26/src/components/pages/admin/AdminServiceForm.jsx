import { Link, useParams } from "react-router-dom";
import { useServices } from "../../../hooks/useServices.js";
import ServiceForm from "../../admin/services/ServiceForm.jsx";
import DataState from "../../ui/DataState.jsx";

function AdminServiceForm() {
  const { id } = useParams();
  const { services, loading, error, reload } = useServices();
  const service = id ? services.find((s) => s.id === id) : null;

  return (
    <DataState
      loading={loading && services.length === 0}
      error={error}
      empty={Boolean(id && !service)}
      emptyText={
        <>
          Услуга не найдена.{" "}
          <Link to="/admin/services" className="underline">
            К услугам
          </Link>
        </>
      }
      onRetry={reload}
    >
      <ServiceForm
        key={id ?? "new"}
        service={service}
        services={services}
        reload={reload}
      />
    </DataState>
  );
}

export default AdminServiceForm;
