
function ConditionalMessage () {
    let isPremium = true;
    return <h1>{isPremium ? "Thank you for being a premium member!" :
    "Upgrade to premium to enjoy excludsive features!"}</h1>
}

export default ConditionalMessage;