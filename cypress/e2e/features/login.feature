Feature: Login no sistema

  Scenario: Login com sucesso

    Given que acesso a página de login
    When informo usuario "standard_user"
    And informo senha "secret_sauce"
    And clico no botão login
    Then devo visualizar a página inicial