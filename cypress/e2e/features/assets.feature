Feature: Nuevo Usuario

  Scenario: Usuario ingresa en Assets
    Given el usuario ingresa a la aplicación web
    When inicia sesión con credenciales válidas
    And hace click en Assets
    
    #Then se muestra el dashboard
 