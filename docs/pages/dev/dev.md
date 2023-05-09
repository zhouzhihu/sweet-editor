## 插件开发 <!-- {docsify-ignore-all} -->

## 目录结构

![插件目录](../../_media/dev/pluginDev.png)

* pom.xml

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    <parent>
        <artifactId>egrand-cloud-plugins</artifactId>
        <groupId>com.egrand.cloud</groupId>
        <version>${revision}</version>
    </parent>

    <artifactId>egrand-cloud-plugin-esb-redis</artifactId>
    <name>Egrand Cloud ESB Plugin Redis</name>
    <description>Egrand Cloud ESB Plugin Redis</description>

    <properties>
        <main.basedir>${basedir}/../..</main.basedir>
        <!-- 定义插件ID -->
        <plugin.id>egrand-cloud-plugin-esb-redis</plugin.id>
        <!-- 定义插件启动类 -->
        <plugin.class>com.egrand.cloud.plugin.esb.redis.EsbRedisPlugin</plugin.class>
        <!-- 定义插件版本 -->
        <plugin.version>${revision}</plugin.version>
        <!-- 定义插件生成商 -->
        <plugin.provider>Egrand</plugin.provider>
        <!-- 定义插件描述 -->
        <plugin.description>ESB中Redis插件定义，为Sweet-API提供Redis操作接口</plugin.description>
        <plugin.dependencies />
    </properties>

    <dependencies>
        <!-- 基础依赖包(必须添加) -->
        <dependency>
            <groupId>com.egrand.cloud</groupId>
            <artifactId>egrand-cloud-plugin-esb</artifactId>
            <scope>provided</scope>
        </dependency>
        <!-- 插件本身增加的依赖 -->
        <dependency>
            <groupId>com.egrand.cloud</groupId>
            <artifactId>egrand-cloud-starter-redis</artifactId>
            <scope>provided</scope>
        </dependency>
        <dependency>
            <groupId>org.projectlombok</groupId>
            <artifactId>lombok</artifactId>
            <optional>true</optional>
        </dependency>
    </dependencies>

    <!-- 插件打包定义 -->
    <build>
        <plugins>
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-antrun-plugin</artifactId>
                <executions>
                    <execution>
                        <id>unzip jar file</id>
                        <phase>package</phase>
                        <configuration>
                            <target>
                                <unzip src="target/${project.artifactId}-${project.version}.${project.packaging}" dest="target/plugin-classes" />
                            </target>
                        </configuration>
                        <goals>
                            <goal>run</goal>
                        </goals>
                    </execution>
                </executions>
            </plugin>
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-assembly-plugin</artifactId>
                <version>2.3</version>
                <configuration>
                    <descriptors>
                        <descriptor>
                            src/main/assembly/assembly.xml
                        </descriptor>
                    </descriptors>
                    <appendAssemblyId>false</appendAssemblyId>
                </configuration>
                <executions>
                    <execution>
                        <id>make-assembly</id>
                        <phase>package</phase>
                        <goals>
                            <goal>attached</goal>
                        </goals>
                    </execution>
                </executions>
            </plugin>
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-jar-plugin</artifactId>
                <configuration>
                    <archive>
                        <!-- 插件信息打包 -->
                        <manifestEntries>
                            <Plugin-Id>${plugin.id}</Plugin-Id>
                            <Plugin-Class>${plugin.class}</Plugin-Class>
                            <Plugin-Version>${plugin.version}</Plugin-Version>
                            <Plugin-Provider>${plugin.provider}</Plugin-Provider>
                            <Plugin-Description>${plugin.description}</Plugin-Description>
                            <Plugin-Dependencies>${plugin.dependencies}</Plugin-Dependencies>
                            <Plugin-ConfigFileName>${plugin.configFileName}</Plugin-ConfigFileName>
                        </manifestEntries>
                    </archive>
                </configuration>
            </plugin>
            <plugin>
                <artifactId>maven-deploy-plugin</artifactId>
                <configuration>
                    <skip>false</skip>
                </configuration>
            </plugin>
        </plugins>
    </build>
</project>
```

* 插件入口

```java
/**
 * ESB中Redis插件定义，为Sweet-API提供Redis操作接口
 */
public class EsbRedisPlugin extends SpringPlugin {

    public EsbRedisPlugin(PluginWrapper wrapper) {
        super(wrapper);
    }

}
```

* Spring启动配置

```java
@ComponentScans(value = {
        @ComponentScan(value = "com.egrand.cloud.redis")
})
@Configuration
public class EsbRedisConfiguration {

    @Bean
    @ConditionalOnMissingBean
    public RedisModule redisModule(RedisTemplate redisTemplate) {
        return new RedisModule(redisTemplate);
    }
}
```

* 自定义打包插件配置

```xml
<assembly>
	<id>plugin</id>
	<formats>
		<format>zip</format>
	</formats>
	<includeBaseDirectory>false</includeBaseDirectory>
	<dependencySets>
		<dependencySet>
			<useProjectArtifact>false</useProjectArtifact>
			<outputDirectory>lib</outputDirectory>
			<!-- 将scope为runtime的依赖包打包到lib目录下。 -->
			<scope>provided</scope>
			<outputFileNameMapping>${artifact.artifactId}-${artifact.baseVersion}.${artifact.extension}</outputFileNameMapping>
			<includes>
				<include>com.egrand.cloud:egrand-cloud-starter-redis</include>
			</includes>
		</dependencySet>
	</dependencySets>
    <fileSets>
        <fileSet>
            <directory>target/plugin-classes</directory>
            <outputDirectory>classes</outputDirectory>
        </fileSet>
    </fileSets>
</assembly>
```