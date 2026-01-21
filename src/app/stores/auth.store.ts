import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthStore {
  private tokenSubject = new BehaviorSubject<string | null>(null);

  readonly token$: Observable<string | null> = this.tokenSubject.asObservable();

  setToken(token: string){
    this.tokenSubject.next(token);
  }

  clear() {
    this.tokenSubject.next(null);
  }

  get token(): string | null {
    return this.tokenSubject.value;
  }

}
