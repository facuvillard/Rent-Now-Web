import { useParams } from 'react-router-dom';
import { getSpace, updateSpace } from 'api';
import Loading from 'components/utils/Loading';
import PageHeader from 'components/utils/PageHeader';
import { useAlert } from 'components/utils/useAlert';
import { useLoad } from 'components/utils/useLoad';
import SpaceForm from './SpaceForm';

export default function EditEspacio() {
  const { idComplejo, idEspacio } = useParams();
  const alert = useAlert();
  const { data: space, loading, error } = useLoad(() => getSpace(idEspacio!), [idEspacio]);
  if (loading || error || !space) return <Loading error={error} />;
  return (
    <>
      <PageHeader title={space.name} back={`/app/complejos/${idComplejo}/espacios`} />
      <SpaceForm
        space={space}
        submitLabel="Guardar cambios"
        onSubmit={async (input) => {
          await updateSpace(space.id, input);
          alert.success('Cancha actualizada');
        }}
      />
      {alert.node}
    </>
  );
}
