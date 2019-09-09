$( document ).ready(function() {

    jQuery('.datetimepicker').datetimepicker();

    connect(); // MQTT


    var url = "https://api.devicewise.com/api";
    var orgKeyLawn = "HUSQVARNA_LAWN_MOWERS";
    var email = "<dashboard-login-email>";
    var password = "<dashboard-login-password>";


    CLOUD.Authentication.auth_and_run(email, password, url, orgKeyLawn, CloudApp);

});
