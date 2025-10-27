import { Component, computed, inject } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map, startWith } from 'rxjs';

@Component({
  selector: 'app-auth-layout',
  imports: [RouterOutlet],
  templateUrl: './auth-layout.component.html',
})
export class AuthLayoutComponent {
  private route = inject(Router);

  private currentUrl = toSignal(
    this.route.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      startWith({ url: this.route.url } as NavigationEnd),
      map((event) => event.url),
      takeUntilDestroyed()
    ),
    { initialValue: this.route.url }
  );

  paginaAuth = computed(() => {
    const url = this.currentUrl();
    const segmentos = url.split('/').filter((s) => s !== '');
    const ultimo = segmentos[segmentos.length - 1];

    // return ultimo === 'register' || ultimo === 'login' ? ultimo : 'null';

    return ultimo === 'login'
      ? 'Iniciar Sesión'
      : ultimo === 'register'
      ? 'Crear Cuenta'
      : 'null';
  });
}
