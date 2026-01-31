Feature: Nuevo Usuario

  Scenario: Usuario ingresa nuevo Usuario
    Given el usuario ingresa a la aplicación web
    When inicia sesión con credenciales válidas
    And hace click en Setting
    And hace click en User Manager 
    And hace click en New user
    And ingresar datos en user information
    And ingresar datos en assign location
    #Then se muestra el dashboard
 