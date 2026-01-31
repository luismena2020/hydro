Feature: Cargar archivos

  Scenario: Usuario carga archivos
    Given el usuario ingresa a la aplicación web
    When inicia sesión con credenciales válidas
    And hace click en Setting
    And hace click en Upload Files
    And hace click en Upload GIS Files
    And hace click en Add Files
    And carga archivo json
 
