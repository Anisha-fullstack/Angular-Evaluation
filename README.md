# AngularEvaluation

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 17.0.0.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.

# Authentication Flow:
Users start by signing up via the SignUpComponent. Upon successful signup or login through SignInComponent, the backend returns a JWT token, which is stored in sessionStorage. All subsequent API requests requiring authentication attach this token as a Bearer token in the HTTP headers using an HTTP interceptor.

# Protected Routes and Role Checks:
Certain routes (e.g., /admin, /client) are protected using Angular route guards. The guard checks if the user is logged in and verifies their role from the stored token. If a user lacks the proper role, they are redirected to a friendly “Forbidden” page, and unauthorized access attempts trigger snack messages.

# Components, Services, and Interceptors:
All API interactions are centralized in the ApiCallsService(written test cases) Components (like SignInComponent, SignUpComponent, AdminDashboardComponent, and ClientDashboardComponent) call these services for data. The HTTP interceptor automatically attaches the JWT to outgoing requests and handles global error responses. Snack bars provide real-time feedback on success, errors, or access issues.

# Setup & Environment Variables:

 run npm install

Run the frontend with npm start 
