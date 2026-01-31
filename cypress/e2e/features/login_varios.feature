Feature: Login

  Scenario Outline: Login con varios usuarios
    Given el usuario está en la página de login
    When ingresa "<user>" y "<password>"
    #Then debe ver el dashboard

  Examples:
    | user                               | password   |
    | jovita.herrera@qa.hydrodigital.com | Default$23 |
    | admin@test.com                     | Admin123   |
    | user@test.com                      | User123    |
