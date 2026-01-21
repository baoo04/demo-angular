import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginPage } from './login.page';
import { AuthService } from '../../services/auth.service';

describe('LoginPage', () => {
  let component: LoginPage;
  let fixture: ComponentFixture<LoginPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginPage],
      providers: [
        {
          provide: AuthService,
          useValue: {
            login: () => Promise.resolve({}),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create login page', () => {
    expect(component).toBeTruthy();
  });

  it('login form should be invalid when empty', () => {
    expect(component.loginForm.invalid).true;
  });

  it('login form should be valid when filled correctly', () => {
    component.loginForm.setValue({
      email: 'test@example.com',
      password: '123456',
    });

    expect(component.loginForm.valid).true;
  });
});
