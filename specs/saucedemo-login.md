# SauceDemo Login

## Application Overview

Covers successful and failed login submissions on the SauceDemo login page.

## Test Scenarios

### 1. SauceDemo login

**Seed:** `tests/seed.spec.ts`

#### 1.1. Standard user can log in successfully

**File:** `tests/saucedemo-login.spec.ts`

**Steps:**
  1. Start with a fresh browser session and navigate to https://www.saucedemo.com.
    - expect: The Swag Labs login page is displayed.
    - expect: The Username and Password textboxes and Login button are visible.
  2. Enter `standard_user` in the Username textbox.
    - expect: The Username textbox contains `standard_user`.
  3. Enter `secret_sauce` in the Password textbox.
    - expect: The Password textbox contains the entered password value.
  4. Select the Login button.
    - expect: The browser navigates to `/inventory.html`.
    - expect: The `Products` heading is visible.
    - expect: The login page error alert is not visible.

#### 1.2. Locked-out user sees a locked error

**File:** `tests/saucedemo-login.spec.ts`

**Steps:**
  1. Start with a fresh browser session and navigate to https://www.saucedemo.com.
    - expect: The Swag Labs login page is displayed.
  2. Enter `locked_out_user` in the Username textbox.
    - expect: The Username textbox contains `locked_out_user`.
  3. Enter `secret_sauce` in the Password textbox.
    - expect: The Password textbox contains the entered password value.
  4. Select the Login button.
    - expect: The URL remains on the login page.
    - expect: An alert is displayed with `Epic sadface: Sorry, this user has been locked out.`
    - expect: The inventory page is not displayed.

#### 1.3. Empty username submission shows required validation

**File:** `tests/saucedemo-login.spec.ts`

**Steps:**
  1. Start with a fresh browser session and navigate to https://www.saucedemo.com.
    - expect: Both credential fields are empty.
  2. Enter `secret_sauce` in the Password textbox without entering a Username.
    - expect: The Password textbox contains `secret_sauce`.
    - expect: The Username textbox remains empty.
  3. Select the Login button.
    - expect: The URL remains on the login page.
    - expect: An alert is displayed with `Epic sadface: Username is required`.

#### 1.4. Empty password submission shows required validation

**File:** `tests/saucedemo-login.spec.ts`

**Steps:**
  1. Start with a fresh browser session and navigate to https://www.saucedemo.com.
    - expect: Both credential fields are empty.
  2. Enter `standard_user` in the Username textbox and leave Password empty.
    - expect: The Username textbox contains `standard_user`.
    - expect: The Password textbox remains empty.
  3. Select the Login button.
    - expect: The URL remains on the login page.
    - expect: An alert is displayed with `Epic sadface: Password is required`.

#### 1.5. Invalid credentials show a credentials mismatch error

**File:** `tests/saucedemo-login.spec.ts`

**Steps:**
  1. Start with a fresh browser session and navigate to https://www.saucedemo.com.
    - expect: Both credential fields are empty.
  2. Enter `invalid_user` in the Username textbox.
    - expect: The Username textbox contains `invalid_user`.
  3. Enter `secret_sauce` in the Password textbox.
    - expect: The Password textbox contains the entered password value.
  4. Select the Login button.
    - expect: The URL remains on the login page.
    - expect: An alert is displayed with `Epic sadface: Username and password do not match any user in this service`.
    - expect: The inventory page is not displayed.
