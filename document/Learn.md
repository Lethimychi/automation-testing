# Follow this example 
Open the site https://talent500.co/auth/signin
Enter email and password.
Click on login button.
Verify user should logged in successfully.
Finaly verify user is log-out successfully.

## Case in handle 
Feature: Login Functionality
Scenario: Login Functionality
Given User navigates to the application
When I enter the username "applitoolsautomation@yopmail.com" and password as "Test@123"
When I click on login button
Then User should logged in successfully
Then Logout from the application

gotoLoginPage()
loginIntoApplication(username, password)
clickLoginButton()
verifyUserInHomePage(homeContent)
logoutFromApplication()

How to run the report or feature i want : npx cucumber-js tests/features/login.feature   --format html:cucumber-report.html

    
