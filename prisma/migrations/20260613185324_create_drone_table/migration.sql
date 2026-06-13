/*
  Warnings:

  - You are about to drop the `usuario` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE `usuario`;

-- CreateTable
CREATE TABLE `Drone` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `numeroSerieDrone` VARCHAR(191) NOT NULL,
    `numeroSerieControladora` VARCHAR(191) NOT NULL,
    `numeroSerieBateria` VARCHAR(191) NOT NULL,
    `numeroSerieRadio` VARCHAR(191) NOT NULL,
    `modelo` ENUM('COLIBRI_LITE', 'COLIBRI_PRO') NOT NULL,
    `cor` VARCHAR(191) NOT NULL,
    `status` ENUM('FABRICADO', 'DISTRIBUIDO') NOT NULL DEFAULT 'FABRICADO',
    `destino` VARCHAR(191) NULL,
    `dataFabricacao` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `dataDistribuicao` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Drone_numeroSerieDrone_key`(`numeroSerieDrone`),
    UNIQUE INDEX `Drone_numeroSerieControladora_key`(`numeroSerieControladora`),
    UNIQUE INDEX `Drone_numeroSerieBateria_key`(`numeroSerieBateria`),
    UNIQUE INDEX `Drone_numeroSerieRadio_key`(`numeroSerieRadio`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
