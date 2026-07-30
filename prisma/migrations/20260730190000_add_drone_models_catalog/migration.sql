CREATE TABLE `DroneModel` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `codigo` VARCHAR(191) NOT NULL,
    `nome` VARCHAR(191) NOT NULL,
    `prefixo` VARCHAR(191) NOT NULL,
    `fotoUrl` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `DroneModel_codigo_key`(`codigo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT INTO `DroneModel` (`codigo`, `nome`, `prefixo`, `fotoUrl`, `createdAt`, `updatedAt`) VALUES
  ('COLIBRI_LITE', 'Colibri Lite', 'CL', '/imagens/ColibriL.png', CURRENT_TIMESTAMP(3), CURRENT_TIMESTAMP(3)),
  ('COLIBRI_PRO', 'Colibri Pro', 'CP', '/imagens/ColibriP.png', CURRENT_TIMESTAMP(3), CURRENT_TIMESTAMP(3));

ALTER TABLE `Drone` ADD COLUMN `modeloId` INTEGER NULL;

UPDATE `Drone` d
INNER JOIN `DroneModel` m ON m.`codigo` = d.`modelo`
SET d.`modeloId` = m.`id`;

ALTER TABLE `Drone` MODIFY `modeloId` INTEGER NOT NULL;

ALTER TABLE `Drone` DROP COLUMN `modelo`;

CREATE INDEX `Drone_modeloId_idx` ON `Drone`(`modeloId`);

ALTER TABLE `Drone` ADD CONSTRAINT `Drone_modeloId_fkey`
    FOREIGN KEY (`modeloId`) REFERENCES `DroneModel`(`id`)
    ON DELETE RESTRICT ON UPDATE CASCADE;