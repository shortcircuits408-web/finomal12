class AppStrings {
  final String lang;
  const AppStrings(this.lang);

  bool get isTamil => lang == 'ta';

  String get appTitle => 'FINOMAL Shield';
  String get scanQrBtn => isTamil ? 'UPI QR ஸ்கேன் செய்' : 'Scan UPI QR';
  String get checkUpiBtn => isTamil ? 'UPI முகவரியைச் சரிபார்' : 'Check UPI ID';
  String get recentHistory => isTamil ? 'சமீபத்திய சோதனைகள்' : 'Recent Risk Checks';
  String get clearHistory => isTamil ? 'வரலாற்றை அழி' : 'Clear History';
  String get safetyTips => isTamil ? 'பாதுகாப்பு குறிப்புகள்' : 'Safety Tips';
  String get privacyNotice => isTamil
      ? 'FINOMAL ஒருபோதும் UPI PIN, OTP அல்லது வங்கி கடவுச்சொல்லைக் கேட்காது.'
      : 'FINOMAL Shield never collects UPI PINs, OTPs, or bank passwords.';
  String get demoNotice => isTamil
      ? 'சோதனைப் பதிப்பு: மாதிரி தரவுகள் மட்டுமே பயன்படுத்தப்படுகின்றன.'
      : 'Synthetic Demo Mode: Risk results use demo data, not live bank feeds.';
  String get cancelPayment => isTamil ? 'பரிவர்த்தனையை ரத்து செய்' : 'Cancel Payment';
  String get continueToUpi => isTamil ? 'UPI செயலிக்குச் செல்' : 'Continue to UPI App';
  String get verifyReminderTitle =>
      isTamil ? 'UPI செயலியில் பெயரைச் சரிபார்க்கவும்' : 'Verify inside your UPI app';
  String get verifyReminderBody => isTamil
      ? 'பணம் செலுத்தும் முன் Google Pay / PhonePe / Paytm செயலியில் வங்கிப் பெயரை உறுதிப்படுத்தவும். பணம் பெற ஒருபோதும் PIN உள்ளிட வேண்டாம்.'
      : 'Check the bank-registered recipient name inside your UPI app before entering your PIN. Never enter a UPI PIN to receive money.';
}
