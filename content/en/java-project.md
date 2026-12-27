---
title: Packages, classes and dependencies
description: Create a package and a main class, find usages, add JUnit or a local JAR and resolve missing imports.
---

Create `org.example.Main` in a source folder to generate the package directories and `Main.java` together. If you need a library, check whether the project uses [Maven or Gradle](#add-a-maven-or-gradle-dependency) or [local JARs](#add-a-local-jar).

> [!NOTE]
> The screenshots show a preview build. Enable [Java Support](/plugins/io.github.lithe-idea.java-support/), open the project and [choose a JDK](/docs/java-jdk/). The first example uses a plain Java project called `inventory`.

## Create a class with a main method

1. Locate the source folder in **Project**. Use `src` for the plain Java sample or the module's `src/main/java` for a conventional Maven or Gradle layout. Tests go in `src/test/java`.
2. Right-click the source folder and choose **New → Java Class**.

![The New submenu on src has Java Class and Package at the top](/static/screenshots/docs-java-class-menu-en.webp)

3. Type `org.example.Main` without the `.java` extension.
4. Select **Class with main()** and click **Create**. For a regular class, choose **Class** instead.

![Enter org.example.Main in New Java Class, select Class with main() and click Create](/static/screenshots/docs-java-class-new-en.webp)

5. Find `src/org/example/Main.java` in the tree. The file should start with `package org.example;`.
6. Click the green triangle next to `main` and choose **Run**. Look for `Hello, World!` in the output. If there are multiple entry points, [pick a main class and module](/docs/java-run/#pick-a-main-class-and-module).

![Main.java under org.example opens with the package declaration, main method and print statement](/static/screenshots/docs-java-class-created-en.webp)

## Create a package first

1. Right-click the source folder and choose **New → Package**.
2. Type `org.example.service` and click **Create**.

![Enter org.example.service in the New Package dialog](/static/screenshots/docs-java-package-new-en.webp)

3. Right-click the new `service` directory, choose **New → Java Class** and enter just `OrderService`.
4. Check for `package org.example.service;` on the first line. If part of the name appears twice, check whether you entered the full package while inside an existing package.

To see each folder separately, open **View Options** at the top of the tree and clear [Compact middle folders](/docs/project-tree/#compact-middle-folders). This leaves the directories on disk intact.

## Find a class, follow a call or rename a symbol

| Goal | Action |
| --- | --- |
| Find a project class | Press <kbd>Shift</kbd> twice, open **Types** and enter `OrderService`. Use **Files** to search by filename |
| Find a method or field | Press <kbd>Shift</kbd> twice, choose **Symbols** and enter the name |
| Open a method definition | Place the caret on a method call and press <kbd>F12</kbd> |
| Find callers | Press <kbd>Shift</kbd>+<kbd>F12</kbd> on the method name |
| Rename a declaration and its usages | Press <kbd>Shift</kbd>+<kbd>F6</kbd> on the symbol, enter a name, confirm and review the changes |

To customize the default shortcuts, open **Settings → Keymap**. **Types** and **Symbols** search the current project. Allow the language server to finish loading first. For a library class, [navigate to its declaration](/docs/search/) from a reference in your code.

### Search by class name

Follow along with [PriceTest from the testing tutorial](/docs/java/#build-a-project-and-rerun-a-failed-test) or use a class in your own project.

1. Press <kbd>Shift</kbd> twice and select **Types**.
2. Type `PriceTest`, select the result in the right package and press <kbd>Enter</kbd>. To look for `PriceTest.java` by path, switch to **Files**.

![Select Types, search for PriceTest and check the matching result](/static/screenshots/docs-java-editor-search-en.webp)

### Follow a call and find usages

1. Find `assertEquals(0, cartTotal());` inside `emptyCart()`.
2. Right-click `cartTotal` and choose **Go To → Definition**, or place the caret on the name and press <kbd>F12</kbd>.

![Right-click the cartTotal call and choose Definition under Go To](/static/screenshots/docs-java-editor-goto-en.webp)

3. The caret moves to `static int cartTotal(int... prices)`. Here you can see why an empty cart returns 1.

![The caret lands on the cartTotal declaration on line 20, below its call on line 17](/static/screenshots/docs-java-editor-method-en.webp)

4. Right-click the method name and choose **Find Usages**, or press <kbd>Shift</kbd>+<kbd>F12</kbd>. Click line 17 in the results to preview the call. Double-click it to return to the assertion.

![The usages list includes the call in PriceTest.java](/static/screenshots/docs-java-editor-uses-en.webp)

### Rename a method and update its usages

1. Right-click `cartTotal` and choose **Rename Symbol**. This menu also contains **Find Usages** and **Reformat Code**.

![The editor menu includes Find Usages, Rename Symbol and Reformat Code](/static/screenshots/docs-java-editor-menu-en.webp)

2. Type `sumPrices` and click **Rename**.

![Enter sumPrices in the Rename Symbol dialog and click Rename](/static/screenshots/docs-java-editor-rename-en.webp)

3. Check that both the declaration and the call in `emptyCart()` now use `sumPrices`. Save and rerun the test. If you still have the original incorrect starting value, [fix it and rerun the failed test](/docs/java/#build-a-project-and-rerun-a-failed-test).

![Both the declaration and the call in the assertion now use sumPrices](/static/screenshots/docs-java-editor-renamed-en.webp)

## Reformat code and organize imports

- **Fix indentation and spacing.** Right-click in the file and choose **Reformat Code**. To format just a block, select it first and right-click inside the selection. This requires range formatting support from the language server.
- **Clean up imports.** Right-click in the Java file and choose **Code → Organize Imports…**. If several classes match, check their full package names before choosing one.
- **Fix a specific error.** Place the caret on the underlined name and right-click **Code → Quick Fix…** to see the actions available at that location.

![The Code submenu contains Quick Fix for the current location and Organize Imports for the file](/static/screenshots/docs-java-editor-code-en.webp)

Review the changes and save. If the class is missing, check the dependencies of the current module and reload the project.

## Add a Maven or Gradle dependency

To add JUnit Jupiter for tests, find the module containing the test file and follow the instructions for its build tool. If JUnit is already present, [verify it](#verify-the-dependency). Keep versions managed by a parent POM, BOM or version catalog.

### Maven

1. Open the module's `pom.xml`. Find `<dependencies>` directly under `<project>` or add a `<dependencies></dependencies>` pair there.
2. Add this dependency inside the block. The `test` scope makes it available to test code only.

```xml
<dependency>
    <groupId>org.junit.jupiter</groupId>
    <artifactId>junit-jupiter</artifactId>
    <version>5.13.4</version>
    <scope>test</scope>
</dependency>
```

3. Save the file. Open **Maven** on the right, hover over the project name and click the circular **Reload** arrow.
4. Expand **Dependencies** and look for `org.junit.jupiter:junit-jupiter` with `test` on the right.

![Reload on the Maven project row and the junit-jupiter test dependency in the tree](/static/screenshots/docs-java-maven-deps-en.webp)

### Gradle

1. Open the module's `build.gradle.kts` or `build.gradle`. This example uses the `java` plugin and `mavenCentral()`.
2. Choose the syntax for your file. Merge the following lines into your existing dependencies and test task, skipping entries that are already there.

**Kotlin** (`build.gradle.kts`)

```kotlin
dependencies {
    testImplementation(platform("org.junit:junit-bom:5.13.4"))
    testImplementation("org.junit.jupiter:junit-jupiter")
    testRuntimeOnly("org.junit.platform:junit-platform-launcher")
}

tasks.test {
    useJUnitPlatform()
}
```

**Groovy** (`build.gradle`)

```groovy
dependencies {
    testImplementation platform('org.junit:junit-bom:5.13.4')
    testImplementation 'org.junit.jupiter:junit-jupiter'
    testRuntimeOnly 'org.junit.platform:junit-platform-launcher'
}

test {
    useJUnitPlatform()
}
```

3. Save and click **Reload** on the project row in **Gradle**. Find **test** under **Tasks → verification**.

![The Gradle window shows the test task under Tasks and verification](/static/screenshots/docs-java-gradle-classes-en.webp)

### Verify the dependency

1. Under `src/test/java`, create `org.example.CartSumTest` using the regular **Class** template. Use this code in the new file.

```java
package org.example;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class CartSumTest {
    @Test
    void emptyCart() {
        int[] prices = {};
        assertEquals(0, java.util.Arrays.stream(prices).sum());
    }
}
```

2. Save and run the [Maven test phase](/docs/java-maven/#compile-test-and-package) or [Gradle test task](/docs/java-gradle/#compile-test-and-package-java-code). You can also click the green triangle next to `CartSumTest`.
3. Check that `emptyCart` appears and passes. If the build succeeds with zero tests, check for skipped tests, a Maven Surefire version that supports JUnit 5 or a missing Gradle `useJUnitPlatform()` call.

If the Gradle **Dependencies** node fails to load, try **test** under **Tasks**. You can also run the project's `./gradlew test` (`.\gradlew.bat test` on Windows) from the root to check dependency resolution and test execution.

## Add a local JAR

Look at the file shown in the upper right of **Project Structure → Modules**. Maven and Gradle supply a read-only classpath here. This example uses an Eclipse project with a `.classpath` file.

1. Click the top-right gear and choose **Project Structure → Modules**.
2. Select the module. Check the source folders under **Sources**. Open **Paths** to check the compiler output directory.

![Select wtp-demo in Modules to see src under Sources beside Paths and Dependencies](/static/screenshots/docs-java-module-source-en.webp)

3. Open **Dependencies**, click **＋** above the list and choose **JARs or ZIPs…**.
4. Pick a local file, review the list and click **Apply**. Select **Test only** for a test library.

![The Dependencies tab has a JRE selector and a plus button above the list](/static/screenshots/docs-java-module-jar-en.webp)

Saving updates the module's `.classpath`. For a shared project, prefer a file inside the module and review the paths before committing. For a plain Java folder backed by `.vscode/settings.json`, look for **JAR file** or **JAR directory** in the editable dependency list.

## Why is the import still red?

- **Only production code fails.** JUnit in this example is for tests. Put test code in `src/test/java`. Add libraries used by application code to the module's compile dependencies.
- **The build fails too.** Find the first download or version error. Check [Maven mirrors and repositories](/docs/java-maven/#set-the-user-settings-file-and-local-repository) or [Gradle offline mode](/docs/java-gradle/#change-the-cache-directory-or-turn-off-offline-mode).
- **Tests pass but the editor shows errors.** Open the project root, let Java Support finish importing and check the module's source folders and dependencies in **Project Structure → Modules**.

## Related

- [Configure Maven and its local repository](/docs/java-maven/)
- [Import and build a Gradle project](/docs/java-gradle/)
- [Build a project and rerun a failed test](/docs/java/#build-a-project-and-rerun-a-failed-test)
- [Search and navigation](/docs/search/)
