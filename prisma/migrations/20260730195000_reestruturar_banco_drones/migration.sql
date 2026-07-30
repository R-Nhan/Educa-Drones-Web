DROP TABLE IF EXISTS `Drone`;
DROP TABLE IF EXISTS `ModeloDrone`;
DROP TABLE IF EXISTS `Controladora`;
DROP TABLE IF EXISTS `Bateria`;
DROP TABLE IF EXISTS `Motor`;

CREATE TABLE `ModeloDrone` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `codigo` VARCHAR(191) NOT NULL,
    `nome` VARCHAR(191) NOT NULL,
    `fotoUrl` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `ModeloDrone_codigo_key`(`codigo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `Controladora` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `marca` VARCHAR(191) NOT NULL,
    `modelo` VARCHAR(191) NOT NULL,
    `numeroSerie` VARCHAR(191) NOT NULL,
    `fotoUrl` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Controladora_numeroSerie_key`(`numeroSerie`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `Bateria` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nome` VARCHAR(191) NOT NULL,
    `numeroCelulas` INTEGER NOT NULL,
    `fotoUrl` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `Motor` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `modelo` VARCHAR(191) NOT NULL,
    `kv` INTEGER NOT NULL,
    `fotoUrl` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `Drone` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `numeroSerieDrone` VARCHAR(191) NOT NULL,
    `modeloId` INTEGER NOT NULL,
    `controladoraId` INTEGER NOT NULL,
    `bateriaId` INTEGER NOT NULL,
    `motorId` INTEGER NOT NULL,
    `status` ENUM('FABRICADO', 'DISTRIBUIDO') NOT NULL DEFAULT 'FABRICADO',
    `destino` VARCHAR(191) NULL,
    `dataFabricacao` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `dataDistribuicao` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Drone_numeroSerieDrone_key`(`numeroSerieDrone`),
    INDEX `Drone_modeloId_idx`(`modeloId`),
    INDEX `Drone_controladoraId_idx`(`controladoraId`),
    INDEX `Drone_bateriaId_idx`(`bateriaId`),
    INDEX `Drone_motorId_idx`(`motorId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

ALTER TABLE `Drone` ADD CONSTRAINT `Drone_modeloId_fkey`
    FOREIGN KEY (`modeloId`) REFERENCES `ModeloDrone`(`id`)
    ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE `Drone` ADD CONSTRAINT `Drone_controladoraId_fkey`
    FOREIGN KEY (`controladoraId`) REFERENCES `Controladora`(`id`)
    ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE `Drone` ADD CONSTRAINT `Drone_bateriaId_fkey`
    FOREIGN KEY (`bateriaId`) REFERENCES `Bateria`(`id`)
    ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE `Drone` ADD CONSTRAINT `Drone_motorId_fkey`
    FOREIGN KEY (`motorId`) REFERENCES `Motor`(`id`)
    ON DELETE RESTRICT ON UPDATE CASCADE;