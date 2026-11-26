=== AddressZen ===
Contributors: addresszen
Donate link: https://addresszen.com/
Tags: address, validation, search, checkout, data, addresszen
Requires at least: 5.0
Tested up to: 7.2
Stable tag: 1.2.4
Requires PHP: 7.4.0
License: MIT
License URI: https://github.com/addresszen/woocommerce/blob/master/LICENSE

AddressZen Address Lookup for WooCommerce

== Description ==

The AddressZen extension verifies US and international addresses directly on your WooCommerce forms. As users type, it catches errors, auto-corrects mistakes, and displays accurate suggestions in real time, reducing the risk of incomplete or invalid entries.

Address data is sourced from USPS and other trusted global providers. For US addresses, results are formatted to USPS standards and include secondary details like apartment, floor, or suite numbers.  The plugin also accounts for language and formatting differences across regions, making it ideal for ecommerce stores that ship internationally. With cleaner data at checkout, you’ll see fewer failed deliveries, faster order processing, and a better shopping experience for your customers.

= Benefits =

- *Speed up the Checkout Process.* Reduce the time it takes to accurately insert an address on your checkout
- *Increase Deliverability.* Reduce failed deliveries by making address entry easier and less error prone
- *Ensure Data Quality.* Ensure the address information you collect is complete, consistent, and ready for use across systems

= How It Works =

AddressZen Autocomplete can be added to:

- Billing address forms
- Shipping address forms
- Account address forms

= Features =

- *Comprehensive Data:* Access accurate and up-to-date address data for the US and over 240 countries and territories
- *Error Correction:* Catches and corrects typos and formatting issues automatically, making sure addresses are in the right local format
- *Accessibility:* Works with screen readers so everyone can easily confirm their address
- *Custom Setup:* You can adjust the settings for each website or store as needed
- *Failsafe Functionality:* Checks if your API Key is working before showing address fields. If your API key isn’t active or properly configured, customers can still manually enter their address

= Customisable Features =

- Automatically populate the organisation name based on the selected address
- Add a separate Address Lookup field above your address form. By default, it fills in the first address line when a suggestion is selected
- Enable or disable address verification based on the selected country. This is useful if you're only supporting specific regions

= Other Supported Forms/Plugins=

AddressZen works with a wide range of form builders on Wordpress. Setup guides are available for:

[Contact Form 7](https://docs.addresszen.com/docs/integrations/contact-form-7)
[Formidable Forms](https://docs.addresszen.com/docs/integrations/formidable)
[Forminator Forms](https://docs.addresszen.com/docs/integrations/formidable)
[Ninja Forms](https://docs.addresszen.com/docs/integrations/ninja-forms)
[Gutenberg Forms](https://docs.addresszen.com/docs/integrations/gutenberg)

= Account & Pricing =

To use our service, you'll need a separate AddressZen account, which you can create on our [sign-up page.](https://account.addresszen.com/users/sign_up?utm_source=wordpress&utm_medium=referral&utm_campaign=woocommerce).

Enjoy a 30-day free trial to check out our features. For pricing details, please visit our [pricing.](https://addresszen.com/pricing?utm_source=wordpress&utm_medium=referral&utm_campaign=woocommerce)

= Need Support? =

If you need help with the installation or have any questions, feel free to [contact our support team.](https://addresszen.com/contact?utm_source=wordpress&utm_medium=referral&utm_campaign=woocommerce)

== Installation ==

= Wordpress Plugins =

1. Install the plugin through the Wordpress plugins screen
2. Activate the plugin through the 'Plugins' screen in WordPress
3. Configure the plugin. Click on the WooCommerce link in the sidebar, then the `Integrations` tab on the settings page and finally `AddressZen`.
4. Add your API Key. You will need to add your API Key from your AddressZen dashboard. Your first key will have a free test balance. To go live, you will need to prepurchase a lookup balance on your key.

== Frequently Asked Questions ==

= How do I create an AddressZen API Key? =

You will need to create an account on Addresszen.com and an API key will be automatically generated for you on the dashboard.

= Is this free to test? =

Yes, every new account starts with 100 free lookups, valid for 30 days, covering US and international addresses. If you require more, you can upgrade your plan and top up manually or with automatic renewal.

= How much does this cost? =

We offer flexible, pay-as-you-go pricing with no fixed monthly fees. Every plan includes access to both US and international address validation. You’re only charged when a full address is returned, and there are no limits on keystrokes. See our [pricing page](https://addresszen.com/pricing?utm_source=wordpress&utm_medium=referral&utm_campaign=woocommerce) or [contact us](https://addresszen.com/contact?utm_source=wordpress&utm_medium=referral&utm_campaign=woocommerce) to find out more.

== Screenshots ==

1. Address autocompletion on accounts pages
2. Address autocompletion on checkout billing and shipping pages
3. Admin console
4. Admin console, second tab

== Changelog ==

= 1.2.4 =
## [1.2.4](https://github.com/addresszen/woocommerce/compare/1.2.3...1.2.4) (2026-11-26)


### Bug Fixes

* bind admin settings toggles with .on('change') ([ae0392c](https://github.com/addresszen/woocommerce/commit/ae0392c19c6e6ca81e053a663885d8fa61eb7e6b))
* declare compatibility with WordPress 7.2 ([c190bfe](https://github.com/addresszen/woocommerce/commit/c190bfeff03a9f63d0c91f26e365f9e90bf7889d))
* **docker:** rebuild the web image on every launch ([b67de46](https://github.com/addresszen/woocommerce/commit/b67de465b21e517c92f842cd397421f89cf98d1c))


= 1.2.3 =
## [1.2.3](https://github.com/addresszen/woocommerce/compare/1.2.2...1.2.3) (2026-11-16)


### Bug Fixes

* support woocommerce 11.3 ([9c78d2b](https://github.com/addresszen/woocommerce/commit/9c78d2bc2705c75015855374592775be53ad4c37))


= 1.2.2 =
## [1.2.2](https://github.com/addresszen/woocommerce/compare/1.2.1...1.2.2) (2026-11-10)


### Bug Fixes

* **ci:** use the pinned pnpm version from package metadata ([f476b79](https://github.com/addresszen/woocommerce/commit/f476b79463188c86780db135dc3f94029d982617))
* **dev:** make database readiness checks portable ([425b54e](https://github.com/addresszen/woocommerce/commit/425b54e1096e38ccd147b6100abd94855f7289fa))
* **security:** [breaking] 10 dependency fixes (linkify-it, source-map-js, tar-fs, ws, axios, basic-ftp, follow-redirects, nanoid, svgo, serialize-javascript), CVSS max 8.7 ([9637155](https://github.com/addresszen/woocommerce/commit/9637155521198b156ba2b8084c9a39a8168fc9e3))
* **security:** 10 dependency fixes (handlebars, shell-quote, websocket-driver, proxy-addr, rollup, form-data, immutable, joi, minimatch, node-forge) ([89111b4](https://github.com/addresszen/woocommerce/commit/89111b41514687b5c5dde2d03dc7f55e677f51b9))
* **security:** complete dependency updates and patch deepmerge ([824e164](https://github.com/addresszen/woocommerce/commit/824e16419c3f15b6f79fafa1ecf872627fd52ab7))
* **security:** declare overrides in package.json for pnpm 9 CI ([c0a5f89](https://github.com/addresszen/woocommerce/commit/c0a5f893c17e039de33f262c9967b12d7aceeeea))
* **security:** ws 8.20.1 -> 8.21.0 (CVE-2026-48779) ([1e296a8](https://github.com/addresszen/woocommerce/commit/1e296a81318596ca49230cc0c70aac522e5bbebb))


= 1.2.1 =
## [1.2.1](https://github.com/addresszen/woocommerce/compare/1.2.0...1.2.1) (2026-10-29)


### Bug Fixes

* state the 100-lookup, 30-day free trial in the WordPress.org listing ([31d659c](https://github.com/addresszen/woocommerce/commit/31d659c0195046a8921013302e8844aae06b1b06))





= 1.2.0 =
# [1.2.0](https://github.com/addresszen/woocommerce/compare/1.1.0...1.2.0) (2026-10-06)


### Bug Fixes

* **blocks:** fill billing address when using same address for billing ([e62df3b](https://github.com/addresszen/woocommerce/commit/e62df3b2ccd760b31d659c552ef594ae99566368)), closes [ideal-postcodes/woocommerce#949](https://github.com/ideal-postcodes/woocommerce/issues/949)


### Features

* allow customising the Address Finder label ([2117d89](https://github.com/addresszen/woocommerce/commit/2117d89ac5edf66a2d4629e097cb56137fe65f0e)), closes [ideal-postcodes/woocommerce#929](https://github.com/ideal-postcodes/woocommerce/issues/929)
* **blocks:** populate a third address line field in the Blocks checkout ([f3af7cc](https://github.com/addresszen/woocommerce/commit/f3af7cce28c32cc32542468c1d5ee8f41abb1c60)), closes [ideal-postcodes/woocommerce#938](https://github.com/ideal-postcodes/woocommerce/issues/938)





= 1.1.0 =
# [1.1.0](https://github.com/addresszen/woocommerce/compare/1.0.2...1.1.0) (2026-09-02)


### Bug Fixes

* expose usZip5Only in classic frontend config ([f2b4540](https://github.com/addresszen/woocommerce/commit/f2b4540221716396f0966c4f2d30fa5deff5f40f))


### Features

* add WooCommerce Blocks checkout integration and migrate tests to Playwright ([3619d87](https://github.com/addresszen/woocommerce/commit/3619d8749ba7e0df53fd4c8865bf7fb567c07516))
* **validation:** add US ZIP+4 to ZIP-5 truncation option ([07c8240](https://github.com/addresszen/woocommerce/commit/07c82400e3525253b75524f0eb912eade72108e8))





= 1.0.1 =
## [1.0.1](https://github.com/addresszen/woocommerce/compare/1.0.0...1.0.1) (2025-09-17)


### Bug Fixes

* **axios:** bump @ideal-postcodes/address-finder from 5.2.4 to 5.2.6 ([4d22389](https://github.com/addresszen/woocommerce/commit/4d223892e885b20b673d6fac910ac3c2a4f2813a))





= 1.0.0 =
# 1.0.0 (2025-08-07)


### Features

* initial release of AddressZen WooCommerce plugin ([12b6245](https://github.com/addresszen/woocommerce/commit/12b62452a87a7639213ad09b459ef502f1e7bd5f))





