import { TestBed } from '@angular/core/testing';
import { ApiCallsService } from './api-calls.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import jwtDecode from 'jwt-decode';

describe('ApiCallsService', () => {
  let service: ApiCallsService;
  let httpMock: HttpTestingController;
  let mockRouter: jasmine.SpyObj<Router>;

  beforeEach(() => {
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        ApiCallsService,
        { provide: Router, useValue: mockRouter }
      ]
    });
    service = TestBed.inject(ApiCallsService);
    httpMock = TestBed.inject(HttpTestingController);
    sessionStorage.clear();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return true for isLoggedIn if token exists', () => {
    sessionStorage.setItem('token', 'dummy');
    expect(service.isLoggedIn()).toBeTrue();
  });

  it('should return false for isLoggedIn if no token', () => {
    expect(service.isLoggedIn()).toBeFalse();
  });

  it('should logout and navigate to sign-in', () => {
    sessionStorage.setItem('token', 'dummy');
    service.logout();
    expect(sessionStorage.getItem('token')).toBeNull();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/sign-in']);
  });

  it('should decode token and get user role', () => {
  const dummyToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiQWRtaW4ifQ.dummy';
  sessionStorage.setItem('token', dummyToken);
  expect(service.getUserRole()).toBe('Admin');
});


  it('should handle invalid token gracefully', () => {
    sessionStorage.setItem('token', 'invalid.token');
    expect(service.getUserRole()).toBeNull();
  });

  it('should call postUser API', () => {
    const signupData = { email: 'a@b.com', password: '123' };
    service.postUser(signupData).subscribe(res => expect(res).toEqual({ success: true }));
    const req = httpMock.expectOne('/api/signup');
    expect(req.request.method).toBe('POST');
    req.flush({ success: true });
  });

  it('should call signIn API', () => {
    const payload = { email: 'a@b.com', password: '123' };
    service.signIn(payload).subscribe(res => expect(res.token).toBe('abc123'));
    const req = httpMock.expectOne('/api/signin');
    expect(req.request.method).toBe('POST');
    req.flush({ token: 'abc123' });
  });

  it('should call getUser API', () => {
    service.getUser().subscribe(res => expect(res.name).toBe('Test User'));
    const req = httpMock.expectOne('/api/get-user-profile');
    expect(req.request.method).toBe('GET');
    req.flush({ name: 'Test User' });
  });

  it('should call getClientOnly API', () => {
    service.getClientOnly().subscribe(res => expect(res.message).toBe('client only'));
    const req = httpMock.expectOne('/api/client-only');
    expect(req.request.method).toBe('GET');
    req.flush({ message: 'client only' });
  });

  it('should call getAdminOnly API', () => {
    service.getAdminOnly().subscribe(res => expect(res.message).toBe('admin only'));
    const req = httpMock.expectOne('/api/admin-only');
    expect(req.request.method).toBe('GET');
    req.flush({ message: 'admin only' });
  });

  it('should getRoles API', () => {
    const roles = ['Admin', 'Client'];
    service.getRoles().subscribe(res => expect(res).toEqual(roles));
    const req = httpMock.expectOne('/api/get-all-roles');
    expect(req.request.method).toBe('GET');
    req.flush(roles);
  });

});
