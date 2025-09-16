import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/simple-app.component';

bootstrapApplication(AppComponent, {
  providers: []
})
  .catch((err) => console.error(err));
