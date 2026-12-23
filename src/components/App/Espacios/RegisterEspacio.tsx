import { useNavigate, useParams } from 'react-router-dom';
import { createSpace } from 'api';
import PageHeader from 'components/utils/PageHeader';
import SpaceForm from './SpaceForm';

export default function RegisterEspacio() {
  const { idComplejo } = useParams();
  const navigate = useNavigate();
  const back = `/app/complejos/${idComplejo}/espacios`;
  return (
    <>
      <PageHeader title="Nueva cancha" back={back} />
      <SpaceForm
        submitLabel="Crear cancha"
        onSubmit={async (input) => {
          await createSpace({ ...input, complexId: idComplejo });
          navigate(back);
        }}
      />
    </>
  );
}
