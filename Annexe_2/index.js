import { registerRootComponent } from 'expo';
import LecteurVideo from './LecteurVideo';

function AppRacine() {
  return (
    <LecteurVideo

    />
  );
}

registerRootComponent(AppRacine);