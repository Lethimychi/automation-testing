Feature: Login Feature

  Scenario: Login and logout with valid credentials
    Given User navigates to the application
    When I enter the username "applitoolsautomation@yopmail.com" and password as "Test@123"
    And I click on login button
    Then User should logged in successfully
    And Logout from the application


