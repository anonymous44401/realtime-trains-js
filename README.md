# Realtime Trains API JavaScript Library

---

Maintained and managed by anonymous4401/anonymous44401

![License](https://img.shields.io/github/license/anonymous44401/realtime-trains-js) ![Issues](https://img.shields.io/github/issues/anonymous44401/realtime-trains-js)

### Quick links

[Latest release](https://github.com/anonymous44401/realtime-trains-js/releases/latest)

[Documentation](https://github.com/anonymous44401/realtime-trains-js/wiki/Home)

[Repository](https://github.com/anonymous44401/realtime-trains-js)

[Discord](https://discord.gg/Kv2FAn7SVf)

## About this package

**realtime-trains-js** is an open-source JavaScript API wrapper designed to allow you to access data directly from the Realtime Trains API, in a simple, object-oriented way.

This package can be used for anything railway related, whether you're a rail enthusiast or commuter. The package can be used in **personal** applications or for **personal** rail data access. For **commercial** use, you should contact [Realtime Trains](https://www.realtimetrains.co.uk/). More information can be found on their [API home page](https://api-portal.rtt.io/welcome/).

`realtime-trains-js` is **not** affiliated with [Realtime Trains](https://www.realtimetrains.co.uk/).

## What can I do with this package?

This package allows you to access data directly from the [Realtime Trains API](https://api-portal.rtt.io/welcome/) in object form. `realtime-trains-js` is designed with web applications in mind, so if you're creating a web application, `realtime-trains-js` is for you.

If you're familiar with [`realtime-trains-py`](https://github.com/anonymous44401/realtime-trains-py), then you'll be familiar with our three complexity modes. Since `realtime-trains-js` is designed for web applications, the library only offers one complexity mode, with a raw option. in `realtime-trains-js`, all data is returned as objects.

Check out the [documentation](https://github.com/anonymous44401/realtime-trains-js/wiki/Home).

## Installation Instructions

To install this library, you should either clone, fork or download the [repository](https://github.com/anonymous44401/realtime-trains-js) onto your device.

Once installed, you can import the library. Place the lines below in your file or you can run them directly in your terminal.

```js
import { RealtimeTrainsJs } from "path/to/folder/lib/index.js";

const rtt = RealtimeTrainsJs("<your_request_token>");
```

Check out our full [setup guide](https://github.com/anonymous44401/realtime-trains-js/wiki/Setup) for more help setting up.

You'll need an account for the [Realtime Trains API](https://api-portal.rtt.io/welcome/) to use this package. You can sign up for free by visiting the [API home page](https://api-portal.rtt.io/welcome/).

## Examples

#### Lookup

###### The example below will return all CRS codes and TIPLOCs for London Liverpool Street.

```js
await rtt.lookup("London Liverpool Street");
```

###### The example below will return the location(s) for LST (London Liverpool Street).

```js
await rtt.lookup(null, "LST");
```

###### The example below will return a boolean (true/false) if LST is a code for London Liverpool Street.

```js
await rtt.lookup("London Liverpool Street", "LST");
```

#### Get Departures

###### The example below will return the departure board for London King's Cross at the time you run the program.

```js
await rtt.getDepartures("KNGX");
```

#### Get Service

###### The example below will return the service information of G28171 at the time you run the program.

```js
await rtt.getService("G28171");
```

More in-depth examples can be found on our [examples page](https://github.com/anonymous44401/realtime-trains-js/wiki/Examples).

## Licensing

The **realtime-trains-js** API Wrapper uses an MIT License.

All data is kindly provided by [Realtime Trains](https://www.realtimetrains.co.uk/) through the [Realtime Trains API](https://api-portal.rtt.io/welcome/). This package is not affiliated with [Realtime Trains](https://www.realtimetrains.co.uk/).

## Artificial Intelligence

The `realtime-trains-js` library has been written entirely by hand without any assistance from Artificial Intelligence.

The following items have been written with the _assistance_ of Artificial Intelligence:

- bug_report.md
- CONTRIBUTING.md
- feature_request.md
- README.md
- `realtime-trains-js` Wiki
- SECURITY.md
