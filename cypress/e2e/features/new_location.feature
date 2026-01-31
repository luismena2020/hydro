Feature: Nueva Locacion

  Scenario: Usuario ingresa nueva Locacion
    Given el usuario ingresa a la aplicación web
    When inicia sesión con credenciales válidas
    And hace click en Setting
    And hace click en Locations
    And hace click en View Locations
    And hace click en Add location
    And ingresa información en formulario
    #Then se muestra el dashboard
 
